// ─── DocTrace App State (Backend API + LocalStorage Fallback) ─────────────

function getTodayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const TODAY = getTodayString();
const TOKEN_KEY = 'doctrace_token';
const THEME_KEY = 'doctrace_theme';
const LOCAL_DB_KEY = 'doctrace_local_db';
const PROOF_MAP_KEY = 'doctrace_account_proofs';
const ACTIVE_EMAIL_KEY = 'doctrace_active_email';

function generateSlots(doctors) {
  const slots = [];
  const times = [
    ['09:00', '09:30'],
    ['10:00', '10:30'],
    ['14:00', '14:30'],
    ['15:30', '16:00'],
  ];
  for (let di = 0; di < doctors.length; di++) {
    const doc = doctors[di];
    for (let si = 0; si < times.length; si++) {
      const isBooked = (di % 7 === 1 && si === 0) || (di % 7 === 3 && si === 2);
      slots.push({
        id: `slot-${doc.id}-${si}`,
        doctorId: doc.id,
        startTime: times[si][0],
        endTime: times[si][1],
        date: TODAY,
        isBooked,
      });
    }
  }
  return slots;
}

class AppState {
  constructor() {
    this.doctors = GENERATED_DOCTORS.map(d => ({
      ...d,
      coordinates: { ...d.coordinates },
    }));
    this.slots = generateSlots(this.doctors);
    this.appointments = [];

    // Filters
    this.searchQuery = '';
    this.selectedSpecialty = 'All Specialties';
    this.selectedCity = 'All Cities';
    this.availableOnly = false;

    // UI
    const savedTheme = typeof localStorage !== 'undefined' ? localStorage.getItem(THEME_KEY) : null;
    this.isDark = savedTheme ? savedTheme === 'dark' : true;

    // Auth
    this.currentUser = null;
    this._listeners = new Set();
  }

  get useLocalFallback() {
    return typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
  }

  _getToken() {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
  }

  _setToken(token) {
    if (typeof localStorage === 'undefined') return;
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  }

  _getActiveEmail() {
    if (this.currentUser && this.currentUser.email) return this.currentUser.email.toLowerCase();
    return typeof localStorage !== 'undefined' ? localStorage.getItem(ACTIVE_EMAIL_KEY) : null;
  }

  _setActiveEmail(email) {
    if (typeof localStorage === 'undefined') return;
    if (email) localStorage.setItem(ACTIVE_EMAIL_KEY, email.toLowerCase());
    else localStorage.removeItem(ACTIVE_EMAIL_KEY);
  }

  _getAccountProof(email) {
    if (typeof localStorage === 'undefined' || !email) return null;
    try {
      const map = JSON.parse(localStorage.getItem(PROOF_MAP_KEY) || '{}');
      return map[email.toLowerCase()] || null;
    } catch {
      return null;
    }
  }

  _saveAccountProof(email, proof) {
    if (typeof localStorage === 'undefined' || !email || !proof) return;
    try {
      const map = JSON.parse(localStorage.getItem(PROOF_MAP_KEY) || '{}');
      map[email.toLowerCase()] = proof;
      localStorage.setItem(PROOF_MAP_KEY, JSON.stringify(map));
    } catch {}
  }

  _loadLocalDb() {
    const raw = localStorage.getItem(LOCAL_DB_KEY);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {}
    }
    const fresh = {
      users: [],
      doctors: GENERATED_DOCTORS.map(d => ({ ...d, coordinates: { ...d.coordinates } })),
      slots: generateSlots(GENERATED_DOCTORS),
      appointments: [],
    };
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(fresh));
    return fresh;
  }

  _saveLocalDb(db) {
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
  }

  async _api(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const token = this._getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const proof = this._getAccountProof(this._getActiveEmail());
    if (proof) headers['X-Account-Proof'] = proof;

    const res = await fetch(path, {
      ...options,
      headers,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw data.error || `Request failed (${res.status})`;
    }
    return data;
  }

  subscribe(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  notifyListeners() {
    for (const fn of this._listeners) {
      fn(this);
    }
  }

  async init() {
    const token = this._getToken();
    if (!token) return;

    if (this.useLocalFallback) {
      const db = this._loadLocalDb();
      const user = db.users.find(u => u.id === token);
      if (user) {
        this.currentUser = {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          linkedDoctorId: user.linkedDoctorId || null,
        };
        this._applyLocalBootstrap(db);
      } else {
        this._setToken(null);
      }
      return;
    }

    try {
      const me = await this._api('/api/auth/me');
      this.currentUser = me.user;
      await this.syncFromServer();
    } catch {
      this._setToken(null);
      this.currentUser = null;
    }
  }

  _applyLocalBootstrap(db) {
    this.doctors = db.doctors;
    this.slots = db.slots;
    if (this.currentUser) {
      if (this.currentUser.role === 'doctor' && this.currentUser.linkedDoctorId) {
        this.appointments = db.appointments.filter(
          a => a.doctorId === this.currentUser.linkedDoctorId
        );
      } else {
        this.appointments = db.appointments.filter(
          a => a.patientUserId === this.currentUser.id
        );
      }
    } else {
      this.appointments = [];
    }
  }

  async syncFromServer() {
    if (this.useLocalFallback) {
      const db = this._loadLocalDb();
      this._applyLocalBootstrap(db);
      return;
    }
    const data = await this._api('/api/bootstrap');
    this.doctors = data.doctors || [];
    this.slots = data.slots || [];
    this.appointments = data.appointments || [];
  }

  get filteredDoctors() {
    const q = this.searchQuery.toLowerCase();
    return this.doctors.filter(doc => {
      const nameMatch =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.clinicName.toLowerCase().includes(q) ||
        doc.neighborhood.toLowerCase().includes(q);
      const specMatch =
        this.selectedSpecialty === 'All Specialties' ||
        doc.specialty === this.selectedSpecialty;
      const cityMatch =
        this.selectedCity === 'All Cities' || doc.city === this.selectedCity;
      let availMatch = true;
      if (this.availableOnly) {
        availMatch = this.slots.some(
          s => s.doctorId === doc.id && !s.isBooked && s.date === TODAY
        );
      }
      return nameMatch && specMatch && cityMatch && availMatch;
    });
  }

  slotsForDoctor(doctorId) {
    return this.slots.filter(s => s.doctorId === doctorId);
  }

  get cityList() {
    const unique = Array.from(new Set(this.doctors.map(d => d.city))).sort();
    return ['All Cities', ...unique];
  }

  get specialtyList() {
    const unique = Array.from(new Set(this.doctors.map(d => d.specialty))).sort();
    return ['All Specialties', ...unique];
  }

  async bookSlot({ slotId, patientName, patientPhone, doctorId, paymentMethod }) {
    if (this.useLocalFallback) {
      const db = this._loadLocalDb();
      const idx = db.slots.findIndex(s => s.id === slotId);
      if (idx === -1 || db.slots[idx].isBooked) {
        return 'SLOT_ALREADY_BOOKED';
      }
      db.slots[idx] = { ...db.slots[idx], isBooked: true };
      const appt = {
        id: `appt-${Date.now()}`,
        patientName,
        patientPhone,
        paymentMethod: paymentMethod || 'Cash at Clinic',
        doctorId,
        slotId,
        patientUserId: this.currentUser ? this.currentUser.id : null,
        bookingTime: new Date().toISOString(),
        status: 'confirmed',
      };
      db.appointments.push(appt);
      this._saveLocalDb(db);
      this._applyLocalBootstrap(db);
      this.notifyListeners();
      return null;
    }

    try {
      const res = await this._api('/api/appointments', {
        method: 'POST',
        body: JSON.stringify({
          slotId,
          patientName,
          patientPhone,
          doctorId,
          paymentMethod: paymentMethod || 'Cash at Clinic',
        }),
      });
      const si = this.slots.findIndex(s => s.id === slotId);
      if (si !== -1 && res.slot) this.slots[si] = res.slot;
      if (res.appointment) this.appointments.push(res.appointment);
      this.notifyListeners();
      return null;
    } catch (err) {
      if (err === 'SLOT_ALREADY_BOOKED') {
        await this.syncFromServer();
        this.notifyListeners();
        return 'SLOT_ALREADY_BOOKED';
      }
      throw err;
    }
  }

  async cancelAppointment(appointmentId, slotId) {
    if (this.useLocalFallback) {
      const db = this._loadLocalDb();
      const ai = db.appointments.findIndex(a => a.id === appointmentId);
      if (ai !== -1) db.appointments[ai] = { ...db.appointments[ai], status: 'cancelled' };
      const si = db.slots.findIndex(s => s.id === slotId);
      if (si !== -1) db.slots[si] = { ...db.slots[si], isBooked: false };
      this._saveLocalDb(db);
      this._applyLocalBootstrap(db);
      this.notifyListeners();
      return;
    }

    const res = await this._api('/api/appointments/cancel', {
      method: 'POST',
      body: JSON.stringify({ appointmentId, slotId }),
    });
    const ai = this.appointments.findIndex(a => a.id === appointmentId);
    if (ai !== -1 && res.appointment) {
      this.appointments[ai] = res.appointment;
    }
    const si = this.slots.findIndex(s => s.id === slotId);
    if (si !== -1 && res.slot) {
      this.slots[si] = res.slot;
    }
    this.notifyListeners();
  }

  async login(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    if (this.useLocalFallback) {
      await new Promise(r => setTimeout(r, 400));
      const db = this._loadLocalDb();
      const user = db.users.find(u => u.email.toLowerCase() === cleanEmail);
      if (!user) throw 'Account not found. Please sign up.';
      if (user.password !== password) throw 'Incorrect password.';
      this._setToken(user.id);
      this.currentUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        linkedDoctorId: user.linkedDoctorId || null,
      };
      this._applyLocalBootstrap(db);
      this.notifyListeners();
      return;
    }

    const data = await this._api('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: cleanEmail,
        password,
        accountProof: this._getAccountProof(cleanEmail),
      }),
    });
    this._setToken(data.token);
    this._setActiveEmail(cleanEmail);
    if (data.accountProof) this._saveAccountProof(cleanEmail, data.accountProof);
    this.currentUser = data.user;
    await this.syncFromServer();
    this.notifyListeners();
  }

  async signup(name, email, role, password) {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (this.useLocalFallback) {
      await new Promise(r => setTimeout(r, 400));
      const db = this._loadLocalDb();
      if (db.users.some(u => u.email.toLowerCase() === cleanEmail)) {
        throw 'Email already in use';
      }
      let linkedDoctorId = null;
      if (role === 'doctor') {
        linkedDoctorId = `doc-${Date.now()}`;
        db.doctors.push({
          id: linkedDoctorId,
          name: cleanName.startsWith('Dr.') ? cleanName : `Dr. ${cleanName}`,
          specialty: 'General Physician',
          clinicName: 'My Clinic',
          coordinates: { lat: 24.8607, lng: 67.0011 },
          contactPhone: '+92-000-0000000',
          consultationFee: 1000,
          rating: 0.0,
          neighborhood: 'Unknown',
          city: 'Unknown',
          bio: 'New doctor on DocTrace.',
          avatar: cleanName.length > 0 ? cleanName[0].toUpperCase() : 'D',
          avatarColor: '#2563eb',
        });
        db.slots.push(
          { id: `slot-${linkedDoctorId}-0`, doctorId: linkedDoctorId, startTime: '09:00', endTime: '09:30', date: TODAY, isBooked: false },
          { id: `slot-${linkedDoctorId}-1`, doctorId: linkedDoctorId, startTime: '10:00', endTime: '10:30', date: TODAY, isBooked: false },
          { id: `slot-${linkedDoctorId}-2`, doctorId: linkedDoctorId, startTime: '14:00', endTime: '14:30', date: TODAY, isBooked: false },
          { id: `slot-${linkedDoctorId}-3`, doctorId: linkedDoctorId, startTime: '15:30', endTime: '16:00', date: TODAY, isBooked: false }
        );
      }
      db.users.push({
        id: `usr-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        role,
        linkedDoctorId,
        password,
      });
      this._saveLocalDb(db);
      return;
    }

    const res = await this._api('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name: cleanName, email: cleanEmail, role, password }),
    });
    if (res && res.accountProof) {
      this._saveAccountProof(cleanEmail, res.accountProof);
    }
  }

  async updateProfile(profileData) {
    if (this.useLocalFallback) {
      await new Promise(r => setTimeout(r, 400));
      const db = this._loadLocalDb();
      const userIdx = db.users.findIndex(u => u.id === this.currentUser.id);
      if (userIdx === -1) throw 'User not found';

      const doctorId = db.users[userIdx].linkedDoctorId;
      const docIdx = db.doctors.findIndex(d => d.id === doctorId);
      if (docIdx === -1) throw 'Doctor profile not found';

      if (profileData.name) {
        const clean = profileData.name.replace(/^Dr\.?\s+/i, '').trim() || profileData.name.trim();
        db.users[userIdx].name = clean;
        db.doctors[docIdx].name = `Dr. ${clean}`;
        const parts = clean.split(/\s+/);
        db.doctors[docIdx].avatar = parts.length >= 2
          ? (parts[0][0] + parts[1][0]).toUpperCase()
          : clean[0].toUpperCase();
      }
      if (profileData.specialty) db.doctors[docIdx].specialty = profileData.specialty;
      if (profileData.clinicName) db.doctors[docIdx].clinicName = profileData.clinicName;
      if (profileData.city) db.doctors[docIdx].city = profileData.city;
      if (profileData.neighborhood) db.doctors[docIdx].neighborhood = profileData.neighborhood;
      if (profileData.contactPhone) db.doctors[docIdx].contactPhone = profileData.contactPhone;
      if (profileData.consultationFee !== undefined) {
        db.doctors[docIdx].consultationFee = Number(profileData.consultationFee);
      }
      if (profileData.bio) db.doctors[docIdx].bio = profileData.bio;

      this._saveLocalDb(db);
      this.currentUser.name = db.users[userIdx].name;
      this._applyLocalBootstrap(db);
      this.notifyListeners();
      return;
    }

    const data = await this._api('/api/auth/update', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
    this.currentUser = data.user;
    if (data.accountProof && data.user && data.user.email) {
      this._saveAccountProof(data.user.email, data.accountProof);
    }
    await this.syncFromServer();
    this.notifyListeners();
  }

  logout() {
    this._setToken(null);
    this._setActiveEmail(null);
    this.currentUser = null;
    this.appointments = [];
    this.notifyListeners();
  }

  setSearch(q) {
    this.searchQuery = q;
    this.notifyListeners();
  }

  setSpecialty(s) {
    this.selectedSpecialty = s;
    this.notifyListeners();
  }

  setCity(c) {
    this.selectedCity = c;
    this.notifyListeners();
  }

  setAvailableOnly(v) {
    this.availableOnly = v;
    this.notifyListeners();
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(THEME_KEY, this.isDark ? 'dark' : 'light');
    }
    this.notifyListeners();
  }
}

const appState = new AppState();
