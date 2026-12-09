const {
  getTodayString,
  loadDb,
  saveDb,
  hashPassword,
  verifyPassword,
  signToken,
  verifyToken,
  buildAccountProof,
  restoreFromAccountProof,
  extractBearerToken,
  sanitizeUser,
  readJsonBody,
  sendJson,
} = require('./_store');

function getRoutePath(req) {
  const parsed = new URL(req.url || '/', 'http://localhost');
  const qRoute = req.query && req.query.route;
  const routeParam = Array.isArray(qRoute) ? qRoute.join('/') : (qRoute || parsed.searchParams.get('route'));
  if (routeParam) {
    return '/' + String(routeParam).replace(/^\/+|\/+$/g, '');
  }
  return parsed.pathname.replace(/^\/api/, '').replace(/\/+$/, '') || '/';
}

function computeInitials(name) {
  const clean = String(name || '').replace(/^Dr\.?\s+/i, '').trim();
  if (!clean) return 'D';
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return clean[0].toUpperCase();
}

function stripDoctorPrefix(name) {
  return String(name || '').replace(/^Dr\.?\s+/i, '').trim();
}

async function resolveAuthenticatedUser(req, db) {
  const token = extractBearerToken(req);
  if (!token) return null;
  const claims = verifyToken(token, db.authSecret);
  if (!claims) return null;

  let user = db.users.find(u => u.id === claims.userId);
  if (!user) {
    const proofHeader = req.headers && (req.headers['x-account-proof'] || req.headers['X-Account-Proof']);
    if (proofHeader) {
      const restored = restoreFromAccountProof(db, proofHeader, db.authSecret);
      if (restored && restored.id === claims.userId) {
        await saveDb(db);
        user = restored;
      }
    }
  }
  return user || null;
}

async function handleSignup(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
  const body = await readJsonBody(req);
  const rawName = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const role = body.role === 'doctor' ? 'doctor' : 'patient';
  const password = String(body.password || '');

  if (!rawName || !email || !password) {
    return sendJson(res, 400, { error: 'Please fill all fields' });
  }

  const db = await loadDb();
  if (db.users.some(u => u.email.toLowerCase() === email)) {
    return sendJson(res, 409, { error: 'Email already in use' });
  }

  const cleanName = role === 'doctor' ? stripDoctorPrefix(rawName) || rawName : rawName;
  let linkedDoctorId = null;

  if (role === 'doctor') {
    linkedDoctorId = `doc-${Date.now()}`;
    const today = getTodayString();
    const newDoc = {
      id: linkedDoctorId,
      name: `Dr. ${cleanName}`,
      specialty: 'General Physician',
      clinicName: 'My Clinic',
      coordinates: { lat: 24.8607, lng: 67.0011 },
      contactPhone: '+92-000-0000000',
      consultationFee: 1000,
      rating: 0.0,
      neighborhood: 'Unknown',
      city: 'Unknown',
      bio: 'New doctor on DocTrace.',
      avatar: computeInitials(cleanName),
      avatarColor: '#2563eb',
    };
    db.doctors.push(newDoc);
    db.slots.push(
      { id: `slot-${linkedDoctorId}-0`, doctorId: linkedDoctorId, startTime: '09:00', endTime: '09:30', date: today, isBooked: false },
      { id: `slot-${linkedDoctorId}-1`, doctorId: linkedDoctorId, startTime: '10:00', endTime: '10:30', date: today, isBooked: false },
      { id: `slot-${linkedDoctorId}-2`, doctorId: linkedDoctorId, startTime: '14:00', endTime: '14:30', date: today, isBooked: false },
      { id: `slot-${linkedDoctorId}-3`, doctorId: linkedDoctorId, startTime: '15:30', endTime: '16:00', date: today, isBooked: false }
    );
  }

  const user = {
    id: `usr-${Date.now()}`,
    name: cleanName,
    email,
    role,
    linkedDoctorId,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  db.users.push(user);
  await saveDb(db);

  const accountProof = buildAccountProof(user, db, db.authSecret);
  return sendJson(res, 201, {
    user: sanitizeUser(user),
    accountProof,
  });
}

async function handleLogin(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
  const body = await readJsonBody(req);
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  if (!email || !password) {
    return sendJson(res, 400, { error: 'Please enter email and password' });
  }

  const db = await loadDb();
  let user = db.users.find(u => u.email.toLowerCase() === email);

  if (!user && body.accountProof) {
    const restored = restoreFromAccountProof(db, body.accountProof, db.authSecret);
    if (restored && restored.email.toLowerCase() === email) {
      await saveDb(db);
      user = restored;
    }
  }

  if (!user) {
    return sendJson(res, 401, { error: 'Account not found. Please sign up.' });
  }

  if (!verifyPassword(password, user.passwordHash)) {
    return sendJson(res, 401, { error: 'Incorrect password.' });
  }

  const token = signToken(
    { userId: user.id, email: user.email, role: user.role },
    db.authSecret
  );
  const accountProof = buildAccountProof(user, db, db.authSecret);

  return sendJson(res, 200, {
    token,
    user: sanitizeUser(user),
    accountProof,
  });
}

async function handleMe(req, res) {
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });
  const db = await loadDb();
  const user = await resolveAuthenticatedUser(req, db);
  if (!user) {
    return sendJson(res, 401, { error: 'Unauthorized' });
  }
  return sendJson(res, 200, { user: sanitizeUser(user) });
}

async function handleUpdateProfile(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
  const db = await loadDb();
  const user = await resolveAuthenticatedUser(req, db);
  if (!user) {
    return sendJson(res, 401, { error: 'Unauthorized' });
  }
  if (user.role !== 'doctor' || !user.linkedDoctorId) {
    return sendJson(res, 403, { error: 'Forbidden' });
  }

  const docIdx = db.doctors.findIndex(d => d.id === user.linkedDoctorId);
  if (docIdx === -1) {
    return sendJson(res, 404, { error: 'Doctor profile not found' });
  }

  const body = await readJsonBody(req);
  const userIdx = db.users.findIndex(u => u.id === user.id);
  const doc = db.doctors[docIdx];

  if (body.name !== undefined) {
    const clean = stripDoctorPrefix(body.name);
    if (clean) {
      if (userIdx !== -1) db.users[userIdx].name = clean;
      doc.name = `Dr. ${clean}`;
      doc.avatar = computeInitials(clean);
    }
  }
  if (body.specialty !== undefined && String(body.specialty).trim()) {
    doc.specialty = String(body.specialty).trim();
  }
  if (body.clinicName !== undefined && String(body.clinicName).trim()) {
    doc.clinicName = String(body.clinicName).trim();
  }
  if (body.city !== undefined && String(body.city).trim()) {
    doc.city = String(body.city).trim();
  }
  if (body.neighborhood !== undefined && String(body.neighborhood).trim()) {
    doc.neighborhood = String(body.neighborhood).trim();
  }
  if (body.contactPhone !== undefined && String(body.contactPhone).trim()) {
    doc.contactPhone = String(body.contactPhone).trim();
  }
  if (body.consultationFee !== undefined && !Number.isNaN(Number(body.consultationFee))) {
    doc.consultationFee = Math.max(0, Number(body.consultationFee));
  }
  if (body.bio !== undefined && String(body.bio).trim()) {
    doc.bio = String(body.bio).trim();
  }

  await saveDb(db);
  const updatedUser = userIdx !== -1 ? db.users[userIdx] : user;
  const accountProof = buildAccountProof(updatedUser, db, db.authSecret);

  return sendJson(res, 200, {
    message: 'Profile updated successfully',
    user: sanitizeUser(updatedUser),
    doctor: doc,
    accountProof,
  });
}

async function handleBootstrap(req, res) {
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });
  const db = await loadDb();
  const user = await resolveAuthenticatedUser(req, db);

  let appointments = [];
  if (user) {
    if (user.role === 'doctor' && user.linkedDoctorId) {
      appointments = db.appointments.filter(a => a.doctorId === user.linkedDoctorId);
    } else {
      appointments = db.appointments.filter(a => a.patientUserId === user.id);
    }
  }

  return sendJson(res, 200, {
    doctors: db.doctors,
    slots: db.slots,
    appointments,
  });
}

async function handleBookAppointment(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
  const db = await loadDb();
  const user = await resolveAuthenticatedUser(req, db);
  if (!user) {
    return sendJson(res, 401, { error: 'Please log in to book an appointment.' });
  }

  const body = await readJsonBody(req);
  const slotId = String(body.slotId || '');
  const doctorId = String(body.doctorId || '');
  const patientName = String(body.patientName || '').trim();
  const patientPhone = String(body.patientPhone || '').trim();
  const paymentMethod = String(body.paymentMethod || 'Cash at Clinic');

  const slotIdx = db.slots.findIndex(s => s.id === slotId && s.doctorId === doctorId);
  if (slotIdx === -1 || db.slots[slotIdx].isBooked) {
    return sendJson(res, 409, { error: 'SLOT_ALREADY_BOOKED' });
  }

  db.slots[slotIdx] = { ...db.slots[slotIdx], isBooked: true };
  const appointment = {
    id: `appt-${Date.now()}`,
    patientName,
    patientPhone,
    paymentMethod,
    doctorId,
    slotId,
    patientUserId: user.id,
    bookingTime: new Date().toISOString(),
    status: 'confirmed',
  };
  db.appointments.push(appointment);

  await saveDb(db);
  return sendJson(res, 201, {
    appointment,
    slot: db.slots[slotIdx],
  });
}

async function handleCancelAppointment(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
  const db = await loadDb();
  const user = await resolveAuthenticatedUser(req, db);
  if (!user) {
    return sendJson(res, 401, { error: 'Unauthorized' });
  }

  const body = await readJsonBody(req);
  const appointmentId = String(body.appointmentId || '');
  const slotId = String(body.slotId || '');

  const ai = db.appointments.findIndex(a => a.id === appointmentId);
  if (ai === -1) {
    return sendJson(res, 404, { error: 'Appointment not found' });
  }

  const appt = db.appointments[ai];
  const isOwner = appt.patientUserId === user.id;
  const isAssignedDoctor = user.role === 'doctor' && user.linkedDoctorId === appt.doctorId;
  if (!isOwner && !isAssignedDoctor) {
    return sendJson(res, 403, { error: 'Forbidden' });
  }

  db.appointments[ai] = { ...appt, status: 'cancelled' };

  const si = db.slots.findIndex(s => s.id === (slotId || appt.slotId));
  if (si !== -1) {
    db.slots[si] = { ...db.slots[si], isBooked: false };
  }

  await saveDb(db);
  return sendJson(res, 200, {
    appointment: db.appointments[ai],
    slot: si !== -1 ? db.slots[si] : null,
  });
}

module.exports = async function handler(req, res) {
  try {
    const route = getRoutePath(req);
    if (route === '/health') return await handleSignupOrHealth(res);
    if (route === '/auth/signup') return await handleSignup(req, res);
    if (route === '/auth/login') return await handleLogin(req, res);
    if (route === '/auth/me') return await handleMe(req, res);
    if (route === '/auth/update') return await handleUpdateProfile(req, res);
    if (route === '/bootstrap') return await handleBootstrap(req, res);
    if (route === '/appointments') return await handleBookAppointment(req, res);
    if (route === '/appointments/cancel') return await handleCancelAppointment(req, res);
    return sendJson(res, 404, { error: 'API route not found' });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || 'Internal Server Error' });
  }
};

function handleSignupOrHealth(res) {
  return sendJson(res, 200, { ok: true, service: 'doctrace-api' });
}
