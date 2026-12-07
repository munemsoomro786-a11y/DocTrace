// ─── DocTrace UI & Screen Controllers ───────────────────────────────────

(function () {
  'use strict';

  // ─── Helpers ────────────────────────────────────────────────────────────
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function specialtyColor(s) {
    const m = {
      'General Physician': '#3b82f6',
      'Cardiologist': '#ef4444',
      'Dermatologist': '#8b5cf6',
      'Neurologist': '#10b981',
      'Pediatrician': '#f59e0b',
      'Gynecologist': '#ec4899',
      'Orthopedic Surgeon': '#06b6d4',
    };
    return m[s] || '#6b7280';
  }

  function formatTime(t) {
    const [hStr, m] = t.split(':');
    const h = parseInt(hStr, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${m} ${ampm}`;
  }

  function formatDate(d) {
    if (!d) return '';
    const dt = new Date(`${d}T00:00:00`);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return `${days[dt.getDay()]}, ${months[dt.getMonth()]} ${dt.getDate()}`;
  }

  function computeCountdown(dateStr, timeStr) {
    if (!dateStr) return '';
    const target = new Date(`${dateStr}T${timeStr}:00`);
    const diffMs = target.getTime() - Date.now();
    if (diffMs < 0) return 'Passed';
    const totalMinutes = Math.floor(diffMs / 60000);
    const totalHours = Math.floor(diffMs / 3600000);
    const m = totalMinutes % 60;
    if (totalHours > 24) {
      const days = Math.floor(totalHours / 24);
      return `${days}d ${totalHours % 24}h`;
    }
    if (totalHours > 0) return `${totalHours}h ${m}m`;
    return `${m}m`;
  }

  function showToast(message, type = 'info', duration = 4000) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, duration);
  }

  // ─── Inline SVG Icons ───────────────────────────────────────────────────
  const ICONS = {
    person: (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    medical: (size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12M6 12h12"/><rect x="3" y="3" width="18" height="18" rx="4"/></svg>`,
    email: (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    lock: (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    error: (size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    logout: (size = 17) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    sun: (size = 17) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: (size = 17) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    search: (size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    searchOff: (size = 48) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="8" x2="14" y2="14"/></svg>`,
    calendar: (size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    settings: (size = 15) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    hospital: (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/></svg>`,
    checkCircle: (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    city: (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
    close: (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    starFilled: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#fbbf24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    starOutline: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="rgba(156,163,175,0.4)" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    pin: (size = 12) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    map: (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
    clock: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    people: (size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    eventBusy: (size = 48) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9.5" y1="14" x2="14.5" y2="19"/><line x1="14.5" y1="14" x2="9.5" y2="19"/></svg>`,
  };

  // ─── Reusable Component Renderers ───────────────────────────────────────
  function renderDoctorAvatar(doctor, size = 52) {
    const c = doctor.avatarColor || '#2563eb';
    const radius = Math.round(size * 0.35);
    const fontSize = Math.round(size * 0.33);
    return `
      <div class="doc-avatar" style="
        width:${size}px;height:${size}px;
        border-radius:${radius}px;
        background:${hexToRgba(c, 0.12)};
        border:1.5px solid ${hexToRgba(c, 0.3)};
        color:${c};
        font-size:${fontSize}px;">
        ${escapeHtml(doctor.avatar)}
      </div>`;
  }

  function renderSpecialtyBadge(specialty) {
    const c = specialtyColor(specialty);
    return `
      <span class="specialty-badge" style="
        background:${hexToRgba(c, 0.12)};
        border:1px solid ${hexToRgba(c, 0.3)};
        color:${c};">
        ${escapeHtml(specialty)}
      </span>`;
  }

  function renderStarRating(rating) {
    const filled = Math.round(rating);
    let stars = '';
    for (let i = 0; i < 5; i++) {
      stars += i < filled ? ICONS.starFilled(14) : ICONS.starOutline(14);
    }
    return `
      <span class="star-rating">
        ${stars}
        <span class="star-rating-num">${Number(rating).toFixed(1)}</span>
      </span>`;
  }

  // ─── UI Controller State ────────────────────────────────────────────────
  let activeTab = 0;
  let selectedDoctorId = null;
  let modalDoctor = null;
  let modalSelectedSlot = null;
  let modalPaymentMethod = 'Cash at Clinic';
  let modalPatientName = '';
  let modalPatientPhone = '';
  let modalNameErr = null;
  let modalPhoneErr = null;
  let modalSubmitting = false;

  // Auth screen state
  let authIsLogin = true;
  let authRole = 'patient';
  let authName = '';
  let authEmail = '';
  let authPass = '';
  let authLoading = false;
  let authError = null;

  let countdownInterval = null;

  function syncThemeAttribute() {
    document.documentElement.setAttribute('data-theme', appState.isDark ? 'dark' : 'light');
  }

  // ─── Render Auth Screen ─────────────────────────────────────────────────
  function renderAuthScreen(root) {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }

    root.innerHTML = `
      <div class="auth-wrapper">
        <div class="auth-container">
          <div class="auth-logo">D</div>
          <h1 class="auth-title">DocTrace</h1>
          <p class="auth-subtitle">${authIsLogin ? 'Welcome back, log in to continue.' : 'Create an account to get started.'}</p>

          <form class="auth-card" id="auth-form" novalidate>
            ${!authIsLogin ? `
              <div class="role-selector">
                <button type="button" class="role-btn ${authRole === 'patient' ? 'active' : ''}" data-role="patient">
                  ${ICONS.person(16)}
                  <span>Patient</span>
                </button>
                <button type="button" class="role-btn ${authRole === 'doctor' ? 'active' : ''}" data-role="doctor">
                  ${ICONS.medical(16)}
                  <span>Doctor</span>
                </button>
              </div>
              <div class="field-group">
                <label class="field-label" for="auth-name">Full Name</label>
                <div class="input-wrap">
                  <span class="input-icon">${ICONS.person(18)}</span>
                  <input id="auth-name" type="text" class="text-input has-prefix" placeholder="e.g. Ahmed Ali" value="${escapeHtml(authName)}" />
                </div>
              </div>
            ` : ''}

            <div class="field-group">
              <label class="field-label" for="auth-email">Email Address</label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.email(18)}</span>
                <input id="auth-email" type="email" class="text-input has-prefix" placeholder="name@example.com" value="${escapeHtml(authEmail)}" />
              </div>
            </div>

            <div class="field-group">
              <label class="field-label" for="auth-pass">Password</label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.lock(18)}</span>
                <input id="auth-pass" type="password" class="text-input has-prefix" placeholder="••••••••" value="${escapeHtml(authPass)}" />
              </div>
            </div>

            ${authError ? `
              <div class="error-banner">
                ${ICONS.error(16)}
                <span>${escapeHtml(authError)}</span>
              </div>
            ` : ''}

            <button type="submit" class="primary-btn" id="auth-submit-btn" ${authLoading ? 'disabled' : ''}>
              ${authLoading ? '<span class="spinner"></span>' : (authIsLogin ? 'Log In' : 'Create Account')}
            </button>
          </form>

          <div class="auth-footer">
            <span>${authIsLogin ? "Don't have an account?" : 'Already have an account?'}</span>
            <button type="button" class="link-btn" id="auth-toggle-mode">
              ${authIsLogin ? 'Sign Up' : 'Log In'}
            </button>
          </div>
        </div>
      </div>
    `;

    // Wire events
    const form = document.getElementById('auth-form');
    const nameInput = document.getElementById('auth-name');
    const emailInput = document.getElementById('auth-email');
    const passInput = document.getElementById('auth-pass');

    if (nameInput) nameInput.addEventListener('input', e => { authName = e.target.value; });
    emailInput.addEventListener('input', e => { authEmail = e.target.value; });
    passInput.addEventListener('input', e => { authPass = e.target.value; });

    root.querySelectorAll('.role-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        authRole = btn.getAttribute('data-role');
        renderAuthScreen(root);
      });
    });

    document.getElementById('auth-toggle-mode').addEventListener('click', () => {
      authIsLogin = !authIsLogin;
      authError = null;
      renderAuthScreen(root);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (authLoading) return;
      authError = null;
      authLoading = true;
      renderAuthScreen(root);

      try {
        if (authIsLogin) {
          if (!authEmail || !authPass) {
            throw 'Please enter email and password';
          }
          await appState.login(authEmail.trim(), authPass);
          activeTab = 0;
        } else {
          if (!authName || !authEmail || !authPass) {
            throw 'Please fill all fields';
          }
          await appState.signup(authName.trim(), authEmail.trim(), authRole, authPass);
          showToast('🎉 Account created! Please log in.', 'success');
          authIsLogin = true;
          authPass = '';
        }
      } catch (err) {
        authError = String(err);
      } finally {
        authLoading = false;
        if (!appState.currentUser) {
          renderAuthScreen(root);
        }
      }
    });
  }

  // ─── Render Search Screen (Patient Tab 0) ───────────────────────────────
  function renderStatsBarHtml() {
    const totalDocs = appState.doctors.length;
    const freeSlots = appState.slots.filter(s => !s.isBooked).length;
    const confirmed = appState.appointments.filter(a => a.status === 'confirmed').length;
    const cityCount = new Set(appState.doctors.map(d => d.city)).size;

    const stats = [
      { label: 'Doctors', value: totalDocs, icon: ICONS.hospital(18), color: '#3b82f6' },
      { label: 'Free Slots', value: freeSlots, icon: ICONS.calendar(18), color: '#14b8a6' },
      { label: 'Booked', value: confirmed, icon: ICONS.checkCircle(18), color: '#10b981' },
      { label: 'Cities', value: cityCount, icon: ICONS.city(18), color: '#8b5cf6' },
    ];

    return `
      <div class="stats-row">
        ${stats.map(s => `
          <div class="stat-tile">
            <div style="color:${s.color};display:flex;">${s.icon}</div>
            <div class="stat-tile-value" style="color:${s.color};">${s.value}</div>
            <div class="stat-tile-label">${s.label}</div>
          </div>
        `).join('')}
      </div>`;
  }

  function renderDoctorResultsHtml() {
    const docs = appState.filteredDoctors;
    const hasFilter =
      appState.searchQuery.length > 0 ||
      appState.selectedSpecialty !== 'All Specialties' ||
      appState.selectedCity !== 'All Cities' ||
      appState.availableOnly;

    const resultsRow = `
      <div class="results-row">
        <div class="results-count">
          <strong>${docs.length}</strong> doctor${docs.length !== 1 ? 's' : ''} found
        </div>
        ${hasFilter ? '<button type="button" class="clear-filters-btn" id="clear-filters-btn">Clear filters</button>' : ''}
      </div>`;

    if (docs.length === 0) {
      return resultsRow + `
        <div class="empty-card">
          <div style="color:#8b949e;display:flex;justify-content:center;">${ICONS.searchOff(48)}</div>
          <p class="empty-title">No doctors found</p>
          <p class="empty-sub">Try adjusting your search filters</p>
        </div>`;
    }

    const cards = docs.map(doc => {
      const docSlots = appState.slotsForDoctor(doc.id);
      const availCount = docSlots.filter(s => !s.isBooked).length;
      const isSelected = selectedDoctorId === doc.id;
      const ac = doc.avatarColor || '#2563eb';
      const selectedStyle = isSelected
        ? `border-color:${hexToRgba(ac, 0.8)};border-width:1.5px;box-shadow:0 0 16px ${hexToRgba(ac, 0.2)};`
        : '';
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${doc.coordinates.lat},${doc.coordinates.lng}`;

      return `
        <div class="doctor-card" data-doc-id="${escapeHtml(doc.id)}" style="${selectedStyle}">
          <div class="doc-top">
            ${renderDoctorAvatar(doc, 52)}
            <div class="doc-info">
              <div class="doc-name-row">
                <h3 class="doc-name">${escapeHtml(doc.name)}</h3>
                ${renderSpecialtyBadge(doc.specialty)}
              </div>
              <div class="doc-clinic">${escapeHtml(doc.clinicName)}</div>
              <div class="doc-meta-row">
                ${renderStarRating(doc.rating)}
                <span class="doc-location">
                  ${ICONS.pin(12)}
                  <span>${escapeHtml(doc.neighborhood)}, ${escapeHtml(doc.city)}</span>
                </span>
              </div>
            </div>
          </div>
          <p class="doc-bio">${escapeHtml(doc.bio)}</p>
          <div class="doc-divider"></div>
          <div class="doc-footer">
            <div>
              <div class="doc-stat-label">Fee</div>
              <div class="doc-fee">PKR ${Math.round(doc.consultationFee)}</div>
            </div>
            <div>
              <div class="doc-stat-label">Available</div>
              <div class="doc-avail" style="color:${availCount > 0 ? 'var(--emerald)' : '#8b949e'};">
                ${availCount} slot${availCount !== 1 ? 's' : ''}
              </div>
            </div>
            <div class="doc-actions">
              <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer"
                 class="map-trace-btn" title="Trace on Google Maps" data-stop-card="1">
                ${ICONS.map(18)}
              </a>
              <button type="button" class="view-slots-btn" data-open-doc="${escapeHtml(doc.id)}">
                View Slots →
              </button>
            </div>
          </div>
        </div>`;
    }).join('');

    return resultsRow + `<div class="doctor-list">${cards}</div>`;
  }

  function bindDoctorResultEvents() {
    const clearBtn = document.getElementById('clear-filters-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        appState.searchQuery = '';
        appState.selectedSpecialty = 'All Specialties';
        appState.selectedCity = 'All Cities';
        appState.availableOnly = false;
        appState.notifyListeners();
      });
    }

    document.querySelectorAll('[data-stop-card="1"]').forEach(el => {
      el.addEventListener('click', e => e.stopPropagation());
    });

    document.querySelectorAll('.doctor-card').forEach(card => {
      card.addEventListener('click', () => {
        const docId = card.getAttribute('data-doc-id');
        const doc = appState.doctors.find(d => d.id === docId);
        if (doc) openBookingModal(doc);
      });
    });
  }

  function renderSearchScreen(container) {
    const cities = appState.cityList;
    const specs = appState.specialtyList;

    container.innerHTML = `
      <div class="search-container">
        <div id="stats-bar-mount">${renderStatsBarHtml()}</div>

        <div class="filter-card">
          <div class="filter-search-wrap">
            <span class="input-icon" style="left:12px;">${ICONS.search(17)}</span>
            <input id="filter-search-input" type="text" class="filter-search-input"
              placeholder="Search doctor name or clinic…"
              value="${escapeHtml(appState.searchQuery)}" />
            <button type="button" class="filter-clear-icon" id="filter-search-clear"
              style="display:${appState.searchQuery ? 'flex' : 'none'};" aria-label="Clear search">
              ${ICONS.close(15)}
            </button>
          </div>

          <div class="filter-dropdowns">
            <select id="filter-city-select" class="filter-select">
              ${cities.map(c => `<option value="${escapeHtml(c)}" ${c === appState.selectedCity ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
            </select>
            <select id="filter-spec-select" class="filter-select">
              ${specs.map(s => `<option value="${escapeHtml(s)}" ${s === appState.selectedSpecialty ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('')}
            </select>
          </div>

          <div class="filter-switch-row" id="filter-avail-row" role="switch" aria-checked="${appState.availableOnly}">
            <div class="switch-track ${appState.availableOnly ? 'on' : ''}" id="filter-avail-track">
              <div class="switch-thumb"></div>
            </div>
            <span class="switch-label">Available Today Only</span>
          </div>
        </div>

        <div id="doctor-results-mount">${renderDoctorResultsHtml()}</div>
      </div>
    `;

    const searchInput = document.getElementById('filter-search-input');
    const clearSearchBtn = document.getElementById('filter-search-clear');
    const citySelect = document.getElementById('filter-city-select');
    const specSelect = document.getElementById('filter-spec-select');
    const availRow = document.getElementById('filter-avail-row');

    const updateResultsOnly = () => {
      document.getElementById('stats-bar-mount').innerHTML = renderStatsBarHtml();
      document.getElementById('doctor-results-mount').innerHTML = renderDoctorResultsHtml();
      clearSearchBtn.style.display = appState.searchQuery ? 'flex' : 'none';
      bindDoctorResultEvents();
    };

    searchInput.addEventListener('input', e => {
      appState.searchQuery = e.target.value;
      updateResultsOnly();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      appState.searchQuery = '';
      updateResultsOnly();
      searchInput.focus();
    });

    citySelect.addEventListener('change', e => {
      appState.setCity(e.target.value);
    });

    specSelect.addEventListener('change', e => {
      appState.setSpecialty(e.target.value);
    });

    availRow.addEventListener('click', () => {
      appState.setAvailableOnly(!appState.availableOnly);
    });

    bindDoctorResultEvents();
  }

  // ─── Render Portal Screen (Patient Tab 1) ───────────────────────────────
  function renderAppointmentCardHtml(appt) {
    const doc = appState.doctors.find(d => d.id === appt.doctorId);
    const slot = appState.slots.find(s => s.id === appt.slotId) || {
      id: '',
      doctorId: '',
      startTime: '09:00',
      endTime: '09:30',
      date: '',
      isBooked: false,
    };
    const isCancelled = appt.status === 'cancelled';
    const countdown = computeCountdown(slot.date, slot.startTime);

    return `
      <div class="appt-card ${isCancelled ? 'cancelled' : ''}">
        <div class="appt-top">
          ${doc ? renderDoctorAvatar(doc, 40) : ''}
          <div style="flex:1;min-width:0;">
            <div style="font-weight:700;font-size:14px;color:var(--text-primary);">${escapeHtml(doc?.name || 'Doctor')}</div>
            <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(doc?.specialty || '')} · ${escapeHtml(doc?.clinicName || '')}</div>
          </div>
          <span class="status-badge ${isCancelled ? 'cancelled' : 'confirmed'}">
            ${isCancelled ? '✕ Cancelled' : '✓ Confirmed'}
          </span>
        </div>

        <div class="appt-details-grid">
          <div class="detail-box">
            <div class="detail-box-label">Date &amp; Time</div>
            <div class="detail-box-val">${slot.date ? `${formatDate(slot.date)}\n${formatTime(slot.startTime)}` : '—'}</div>
          </div>
          <div class="detail-box">
            <div class="detail-box-label">Patient</div>
            <div class="detail-box-val">${escapeHtml(appt.patientName)}\n${escapeHtml(appt.patientPhone)}</div>
          </div>
        </div>

        ${!isCancelled ? `
          <div class="appt-bottom">
            <span style="color:var(--blue);display:flex;">${ICONS.clock(14)}</span>
            <span class="countdown-txt ${countdown === 'Passed' ? 'passed' : ''}"
                  data-countdown-date="${escapeHtml(slot.date)}"
                  data-countdown-time="${escapeHtml(slot.startTime)}">
              ${countdown === 'Passed' ? 'Appointment passed' : `In ${countdown}`}
            </span>
            <button type="button" class="cancel-btn" data-cancel-appt="${escapeHtml(appt.id)}" data-cancel-slot="${escapeHtml(appt.slotId)}">
              Cancel
            </button>
          </div>
        ` : ''}
      </div>`;
  }

  function renderPortalScreen(container) {
    const confirmed = appState.appointments.filter(a => a.status === 'confirmed');
    const cancelled = appState.appointments.filter(a => a.status === 'cancelled');

    container.innerHTML = `
      <div class="portal-container">
        <div class="portal-header-card">
          <h2 class="portal-title">Patient Portal</h2>
          <p class="portal-sub">Manage your upcoming and past appointments.</p>
          <div class="portal-chips">
            <div class="stat-chip green">
              <div class="stat-chip-label">Confirmed</div>
              <div class="stat-chip-val" style="color:var(--emerald);">${confirmed.length}</div>
            </div>
            <div class="stat-chip red">
              <div class="stat-chip-label">Cancelled</div>
              <div class="stat-chip-val" style="color:var(--red);">${cancelled.length}</div>
            </div>
          </div>
        </div>

        ${confirmed.length > 0 ? `
          <div class="section-heading">
            <span class="dot" style="background:var(--emerald);"></span>
            <span>Upcoming (${confirmed.length})</span>
          </div>
          <div class="appt-list">
            ${confirmed.map(renderAppointmentCardHtml).join('')}
          </div>
        ` : ''}

        ${cancelled.length > 0 ? `
          <div class="section-heading" style="color:var(--text-subtle);">
            <span class="dot" style="background:var(--text-faint);"></span>
            <span>Cancelled (${cancelled.length})</span>
          </div>
          <div class="appt-list">
            ${cancelled.map(renderAppointmentCardHtml).join('')}
          </div>
        ` : ''}

        ${appState.appointments.length === 0 ? `
          <div class="empty-card">
            <div style="font-size:48px;">📋</div>
            <p class="empty-title">No appointments yet</p>
            <p class="empty-sub">Book your first appointment to get started.</p>
          </div>
        ` : ''}
      </div>
    `;

    container.querySelectorAll('[data-cancel-appt]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const apptId = btn.getAttribute('data-cancel-appt');
        const slotId = btn.getAttribute('data-cancel-slot');
        try {
          await appState.cancelAppointment(apptId, slotId);
        } catch (err) {
          showToast(String(err), 'error');
        }
      });
    });

    if (countdownInterval) clearInterval(countdownInterval);
    countdownInterval = setInterval(() => {
      document.querySelectorAll('[data-countdown-date]').forEach(el => {
        const d = el.getAttribute('data-countdown-date');
        const t = el.getAttribute('data-countdown-time');
        const cd = computeCountdown(d, t);
        el.textContent = cd === 'Passed' ? 'Appointment passed' : `In ${cd}`;
        el.classList.toggle('passed', cd === 'Passed');
      });
    }, 30000);
  }

  // ─── Render Doctor Dashboard (Doctor Tab 0) ─────────────────────────────
  function renderDoctorDashboard(container) {
    const doctorId = appState.currentUser?.linkedDoctorId;
    if (!doctorId) {
      container.innerHTML = '<div class="doctor-container"><p>Error: No linked doctor ID.</p></div>';
      return;
    }

    const myAppointments = appState.appointments.filter(
      a => a.doctorId === doctorId && a.status === 'confirmed'
    );
    const mySlots = appState.slotsForDoctor(doctorId);

    const rawDocName = String(appState.currentUser?.name || '').replace(/^Dr\.?\s+/i, '').trim();

    container.innerHTML = `
      <div class="doctor-container">
        <h1 class="page-h1">Welcome, Dr. ${escapeHtml(rawDocName)} 👋</h1>
        <p class="page-lead">Here is your daily schedule and overview.</p>

        <div class="doc-stats-grid">
          <div class="doc-stat-card">
            <div class="doc-stat-head">
              <span style="color:var(--blue);display:flex;">${ICONS.people(20)}</span>
              <span>Appointments Today</span>
            </div>
            <div class="doc-stat-val">${myAppointments.length}</div>
          </div>
          <div class="doc-stat-card">
            <div class="doc-stat-head">
              <span style="color:var(--emerald);display:flex;">${ICONS.calendar(20)}</span>
              <span>Total Slots</span>
            </div>
            <div class="doc-stat-val">${mySlots.length}</div>
          </div>
        </div>

        <h2 class="section-h2">Upcoming Appointments</h2>

        ${myAppointments.length === 0 ? `
          <div class="empty-card" style="padding:40px 20px;border-radius:16px;">
            <div style="color:var(--text-faint);display:flex;justify-content:center;">${ICONS.eventBusy(48)}</div>
            <p class="empty-title" style="font-size:16px;color:var(--text-muted);">No appointments yet</p>
            <p class="empty-sub">Your schedule is completely clear for now.</p>
          </div>
        ` : myAppointments.map(appt => {
          const slot = mySlots.find(s => s.id === appt.slotId) || { startTime: '09:00' };
          return `
            <div class="doc-appt-row">
              <div class="doc-appt-avatar">${ICONS.person(22)}</div>
              <div style="flex:1;min-width:0;">
                <div style="font-weight:700;font-size:15px;color:var(--text-primary);">${escapeHtml(appt.patientName)}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${escapeHtml(appt.patientPhone)}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-weight:700;font-size:14px;color:var(--text-primary);">${escapeHtml(slot.startTime)}</div>
                <div style="font-size:11px;color:var(--text-subtle);">Today</div>
              </div>
              <button type="button" class="doc-complete-btn" title="Mark as completed"
                data-complete-appt="${escapeHtml(appt.id)}" data-complete-slot="${escapeHtml(appt.slotId)}">
                ${ICONS.checkCircle(22)}
              </button>
            </div>`;
        }).join('')}
      </div>
    `;

    container.querySelectorAll('[data-complete-appt]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const apptId = btn.getAttribute('data-complete-appt');
        const slotId = btn.getAttribute('data-complete-slot');
        try {
          await appState.cancelAppointment(apptId, slotId);
          showToast('Patient marked as completed!', 'info');
        } catch (err) {
          showToast(String(err), 'error');
        }
      });
    });
  }

  // ─── Render Doctor Profile / Clinic Settings (Doctor Tab 1) ──────────────
  function renderDoctorProfile(container) {
    const doctorId = appState.currentUser?.linkedDoctorId;
    if (!doctorId) {
      container.innerHTML = '<div class="doctor-container"><p>Error: No linked doctor ID.</p></div>';
      return;
    }

    let isSaving = false;
    const specialties = [
      'General Physician',
      'Cardiologist',
      'Dermatologist',
      'Neurologist',
      'Pediatrician',
      'Gynecologist',
      'Orthopedic Surgeon',
    ];
    const cities = [
      'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar',
      'Quetta', 'Multan', 'Faisalabad', 'Hyderabad', 'Sialkot',
      'Gujranwala', 'Abbottabad', 'Sukkur', 'Rahim Yar Khan', 'Bahawalpur',
    ];

    function renderContent(draft = null) {
      const doctor = appState.doctors.find(d => d.id === doctorId);
      if (!doctor) {
        container.innerHTML = '<div class="doctor-container"><p>Doctor profile not found.</p></div>';
        return;
      }

      const docEmail = appState.currentUser?.email || `${doctor.name.toLowerCase().replace(/ /g, '.')}@example.com`;
      const values = draft || {
        name: doctor.name,
        specialty: doctor.specialty,
        clinicName: doctor.clinicName,
        city: doctor.city || '',
        neighborhood: doctor.neighborhood || '',
        consultationFee: Math.round(doctor.consultationFee),
        contactPhone: doctor.contactPhone,
        bio: doctor.bio || '',
      };

      container.innerHTML = `
        <div class="doctor-container">
          <h1 class="page-h1">Clinic Settings</h1>
          <p class="page-lead">Manage your public profile and consultation details.</p>

          <form class="settings-card" id="doctor-settings-form" novalidate>
            <div class="settings-top" style="margin-bottom:24px;">
              <div class="settings-avatar">${escapeHtml(doctor.avatar)}</div>
              <div style="min-width:0;">
                <div style="font-size:18px;font-weight:700;color:var(--text-primary);">${escapeHtml(doctor.name)}</div>
                <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">${escapeHtml(docEmail)}</div>
              </div>
            </div>

            <div class="field-group">
              <label class="field-label" for="edit-doc-name">Full Name</label>
              <input type="text" class="text-input" id="edit-doc-name" value="${escapeHtml(values.name)}" ${isSaving ? 'disabled' : ''}>
            </div>

            <div class="field-group">
              <label class="field-label" for="edit-doc-specialty">Specialty</label>
              <input type="text" list="doctrace-specialty-list" class="text-input" id="edit-doc-specialty" value="${escapeHtml(values.specialty)}" ${isSaving ? 'disabled' : ''}>
              <datalist id="doctrace-specialty-list">
                ${specialties.map(s => `<option value="${escapeHtml(s)}"></option>`).join('')}
              </datalist>
            </div>

            <div class="field-group">
              <label class="field-label" for="edit-doc-clinic">Clinic Name</label>
              <input type="text" class="text-input" id="edit-doc-clinic" value="${escapeHtml(values.clinicName)}" ${isSaving ? 'disabled' : ''}>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div class="field-group">
                <label class="field-label" for="edit-doc-city">City</label>
                <input type="text" list="doctrace-city-list" class="text-input" id="edit-doc-city" value="${escapeHtml(values.city)}" ${isSaving ? 'disabled' : ''}>
                <datalist id="doctrace-city-list">
                  ${cities.map(c => `<option value="${escapeHtml(c)}"></option>`).join('')}
                </datalist>
              </div>
              <div class="field-group">
                <label class="field-label" for="edit-doc-neighborhood">Area / Neighborhood</label>
                <input type="text" class="text-input" id="edit-doc-neighborhood" value="${escapeHtml(values.neighborhood)}" ${isSaving ? 'disabled' : ''}>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div class="field-group">
                <label class="field-label" for="edit-doc-fee">Consultation Fee (PKR)</label>
                <input type="number" min="0" class="text-input" id="edit-doc-fee" value="${escapeHtml(values.consultationFee)}" ${isSaving ? 'disabled' : ''}>
              </div>
              <div class="field-group">
                <label class="field-label" for="edit-doc-phone">Contact Phone</label>
                <input type="text" class="text-input" id="edit-doc-phone" value="${escapeHtml(values.contactPhone)}" ${isSaving ? 'disabled' : ''}>
              </div>
            </div>

            <div class="field-group" style="margin-bottom:28px;">
              <label class="field-label" for="edit-doc-bio">Bio / Experience</label>
              <textarea class="text-input" id="edit-doc-bio" rows="3" style="resize:vertical;" ${isSaving ? 'disabled' : ''}>${escapeHtml(values.bio)}</textarea>
            </div>

            <button type="submit" class="primary-btn" id="save-settings-btn" ${isSaving ? 'disabled' : ''}>
              ${isSaving ? '<span class="spinner"></span>' : 'Save Changes'}
            </button>
          </form>
        </div>
      `;

      document.getElementById('doctor-settings-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (isSaving) return;

        const payload = {
          name: document.getElementById('edit-doc-name').value.trim(),
          specialty: document.getElementById('edit-doc-specialty').value.trim(),
          clinicName: document.getElementById('edit-doc-clinic').value.trim(),
          city: document.getElementById('edit-doc-city').value.trim(),
          neighborhood: document.getElementById('edit-doc-neighborhood').value.trim(),
          consultationFee: document.getElementById('edit-doc-fee').value,
          contactPhone: document.getElementById('edit-doc-phone').value.trim(),
          bio: document.getElementById('edit-doc-bio').value.trim(),
        };

        if (!payload.name || !payload.specialty || !payload.clinicName || payload.consultationFee === '' || !payload.contactPhone) {
          showToast('Please fill all required fields', 'error');
          return;
        }

        try {
          isSaving = true;
          renderContent(payload);
          await appState.updateProfile(payload);
          isSaving = false;
          showToast('Profile updated successfully!', 'success');
        } catch (err) {
          isSaving = false;
          showToast(String(err), 'error');
          renderContent(payload);
        }
      });
    }

    renderContent();
  }

  // ─── Booking Modal ──────────────────────────────────────────────────────
  function openBookingModal(doctor) {
    selectedDoctorId = doctor.id;
    modalDoctor = doctor;
    modalSelectedSlot = null;
    modalPaymentMethod = 'Cash at Clinic';
    modalPatientName = '';
    modalPatientPhone = '';
    modalNameErr = null;
    modalPhoneErr = null;
    modalSubmitting = false;
    render();
    renderBookingModal();
  }

  function closeBookingModal() {
    selectedDoctorId = null;
    modalDoctor = null;
    modalSelectedSlot = null;
    const mount = document.getElementById('modal-root');
    if (mount) mount.innerHTML = '';
    render();
  }

  function renderBookingModal() {
    const mount = document.getElementById('modal-root');
    if (!mount) return;
    if (!modalDoctor) {
      mount.innerHTML = '';
      return;
    }

    const doctor = modalDoctor;
    const slots = appState.slotsForDoctor(doctor.id);
    const freeCount = slots.filter(s => !s.isBooked).length;
    const paymentOptions = ['Cash at Clinic', 'JazzCash', 'EasyPaisa', 'Credit/Debit Card'];

    mount.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet" role="dialog" aria-modal="true">
          <div class="drag-handle"></div>

          <div class="modal-header">
            ${renderDoctorAvatar(doctor, 48)}
            <div class="modal-header-info">
              <div class="modal-doc-name">${escapeHtml(doctor.name)}</div>
              <div class="modal-doc-sub">${escapeHtml(doctor.clinicName)} · ${escapeHtml(doctor.neighborhood)}, ${escapeHtml(doctor.city)}</div>
              <div class="modal-doc-badges">
                ${renderSpecialtyBadge(doctor.specialty)}
                <span style="color:var(--teal);font-weight:700;font-size:13px;">PKR ${Math.round(doctor.consultationFee)}</span>
              </div>
            </div>
            <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Close">
              ${ICONS.close(20)}
            </button>
          </div>

          <div class="modal-body">
            <div class="slots-header">
              <div class="slots-title">📅 Available Slots — Today</div>
              <div class="slots-free-pill">${freeCount} free</div>
            </div>

            <div class="slots-grid">
              ${slots.map(slot => {
                const isSelected = modalSelectedSlot && modalSelectedSlot.id === slot.id;
                const cls = slot.isBooked ? 'booked' : (isSelected ? 'selected' : '');
                return `
                  <button type="button" class="slot-btn ${cls}" data-slot-id="${escapeHtml(slot.id)}" ${slot.isBooked ? 'disabled' : ''}>
                    ${slot.isBooked ? `<span class="slot-lock">${ICONS.lock(12)}</span>` : ''}
                    <span class="slot-start">${formatTime(slot.startTime)}</span>
                    <span class="slot-range">${formatTime(slot.startTime)} – ${formatTime(slot.endTime)}</span>
                  </button>`;
              }).join('')}
            </div>

            ${modalSelectedSlot ? `
              <div class="confirm-box">
                <div class="confirm-box-header">
                  <span class="confirm-box-title">Confirm Booking</span>
                  <button type="button" class="link-btn" id="change-slot-btn" style="font-size:12px;">Change slot</button>
                </div>

                <div class="summary-row">
                  <div>
                    <div class="summary-label">Doctor</div>
                    <div class="summary-val">${escapeHtml(doctor.name)}</div>
                  </div>
                  <div>
                    <div class="summary-label">Time</div>
                    <div class="summary-val" style="color:var(--blue);">${formatTime(modalSelectedSlot.startTime)} – ${formatTime(modalSelectedSlot.endTime)}</div>
                  </div>
                  <div>
                    <div class="summary-label">Fee</div>
                    <div class="summary-val" style="color:var(--teal);">PKR ${Math.round(doctor.consultationFee)}</div>
                  </div>
                </div>

                <div class="form-field-sm">
                  <label class="form-label-sm" for="modal-patient-name">Patient Full Name *</label>
                  <input id="modal-patient-name" type="text" class="form-input-sm ${modalNameErr ? 'has-error' : ''}"
                    placeholder="e.g. Ahmed Ali" value="${escapeHtml(modalPatientName)}" />
                  ${modalNameErr ? `<div class="field-error-txt">${escapeHtml(modalNameErr)}</div>` : ''}
                </div>

                <div class="form-field-sm">
                  <label class="form-label-sm" for="modal-patient-phone">Phone Number *</label>
                  <input id="modal-patient-phone" type="tel" class="form-input-sm ${modalPhoneErr ? 'has-error' : ''}"
                    placeholder="e.g. +92-300-1234567" value="${escapeHtml(modalPatientPhone)}" />
                  ${modalPhoneErr ? `<div class="field-error-txt">${escapeHtml(modalPhoneErr)}</div>` : ''}
                </div>

                <div class="form-field-sm" style="margin-bottom:16px;">
                  <label class="form-label-sm" for="modal-payment-method">Payment Method</label>
                  <select id="modal-payment-method" class="form-input-sm">
                    ${paymentOptions.map(po => `<option value="${escapeHtml(po)}" ${po === modalPaymentMethod ? 'selected' : ''}>${escapeHtml(po)}</option>`).join('')}
                  </select>
                </div>

                <button type="button" class="primary-btn" id="modal-confirm-btn" ${modalSubmitting ? 'disabled' : ''}>
                  ${modalSubmitting ? '<span class="spinner"></span>' : `✓ Confirm Booking (${escapeHtml(modalPaymentMethod)})`}
                </button>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    // Wire modal events
    document.getElementById('modal-backdrop').addEventListener('click', e => {
      if (e.target.id === 'modal-backdrop') closeBookingModal();
    });
    document.getElementById('modal-close-btn').addEventListener('click', closeBookingModal);

    mount.querySelectorAll('.slot-btn:not(:disabled)').forEach(btn => {
      btn.addEventListener('click', () => {
        const sid = btn.getAttribute('data-slot-id');
        modalSelectedSlot = slots.find(s => s.id === sid) || null;
        modalNameErr = null;
        modalPhoneErr = null;
        renderBookingModal();
      });
    });

    const changeSlotBtn = document.getElementById('change-slot-btn');
    if (changeSlotBtn) {
      changeSlotBtn.addEventListener('click', () => {
        modalSelectedSlot = null;
        renderBookingModal();
      });
    }

    const nameEl = document.getElementById('modal-patient-name');
    const phoneEl = document.getElementById('modal-patient-phone');
    const payEl = document.getElementById('modal-payment-method');
    const confirmBtn = document.getElementById('modal-confirm-btn');

    if (nameEl) nameEl.addEventListener('input', e => { modalPatientName = e.target.value; });
    if (phoneEl) phoneEl.addEventListener('input', e => { modalPatientPhone = e.target.value; });
    if (payEl) {
      payEl.addEventListener('change', e => {
        modalPaymentMethod = e.target.value;
        if (confirmBtn && !modalSubmitting) {
          confirmBtn.textContent = `✓ Confirm Booking (${modalPaymentMethod})`;
        }
      });
    }

    if (confirmBtn) {
      confirmBtn.addEventListener('click', async () => {
        if (modalSubmitting || !modalSelectedSlot) return;
        modalNameErr = null;
        modalPhoneErr = null;
        let ok = true;

        if (modalPatientName.trim().length < 2) {
          modalNameErr = 'Enter your full name (min 2 chars)';
          ok = false;
        }
        if (!/^[+\d\s\-()\u0660-\u0669]{7,15}$/.test(modalPatientPhone.trim())) {
          modalPhoneErr = 'Enter a valid phone number';
          ok = false;
        }
        if (!ok) {
          renderBookingModal();
          return;
        }

        modalSubmitting = true;
        renderBookingModal();

        let err = null;
        try {
          err = await appState.bookSlot({
            slotId: modalSelectedSlot.id,
            patientName: modalPatientName.trim(),
            patientPhone: modalPatientPhone.trim(),
            doctorId: doctor.id,
            paymentMethod: modalPaymentMethod,
          });
        } catch (e) {
          modalSubmitting = false;
          showToast(String(e), 'error');
          renderBookingModal();
          return;
        }

        modalSubmitting = false;

        if (err) {
          showToast('⚡ Slot already booked. Please choose another.', 'error');
          modalSelectedSlot = null;
          renderBookingModal();
          return;
        }

        showToast(`🎉 Confirmed with ${doctor.name}! Payment: ${modalPaymentMethod}`, 'success', 5000);
        closeBookingModal();
      });
    }
  }

  // ─── Main Shell ─────────────────────────────────────────────────────────
  function renderMainShell(root) {
    const isDoc = appState.currentUser?.role === 'doctor';
    const docId = appState.currentUser?.linkedDoctorId;

    let confirmed = 0;
    if (isDoc && docId) {
      confirmed = appState.appointments.filter(
        a => a.doctorId === docId && a.status === 'confirmed'
      ).length;
    } else {
      confirmed = appState.appointments.filter(a => a.status === 'confirmed').length;
    }

    root.innerHTML = `
      <div class="app-shell">
        <header class="app-header">
          <div class="header-top">
            <div class="header-logo">D</div>
            <span class="header-brand">DocTrace</span>
            <span class="header-badge">${isDoc ? 'Doctor View' : 'Beta'}</span>
            <div class="header-spacer"></div>
            <button type="button" class="icon-square-btn logout" id="logout-btn" title="Log Out" aria-label="Log Out">
              ${ICONS.logout(17)}
            </button>
            <button type="button" class="icon-square-btn" id="theme-toggle-btn" title="Toggle Theme" aria-label="Toggle Theme">
              ${appState.isDark ? ICONS.sun(17) : ICONS.moon(17)}
            </button>
          </div>

          <nav class="header-tabs">
            ${isDoc ? `
              <button type="button" class="nav-tab ${activeTab === 0 ? 'selected' : ''}" data-tab="0">
                ${ICONS.calendar(15)}
                <span>My Schedule</span>
                ${confirmed > 0 ? `<span class="tab-badge">${confirmed}</span>` : ''}
              </button>
              <button type="button" class="nav-tab ${activeTab === 1 ? 'selected' : ''}" data-tab="1">
                ${ICONS.settings(15)}
                <span>Clinic Settings</span>
              </button>
            ` : `
              <button type="button" class="nav-tab ${activeTab === 0 ? 'selected' : ''}" data-tab="0">
                ${ICONS.search(15)}
                <span>Find Doctors</span>
              </button>
              <button type="button" class="nav-tab ${activeTab === 1 ? 'selected' : ''}" data-tab="1">
                ${ICONS.calendar(15)}
                <span>My Appointments</span>
                ${confirmed > 0 ? `<span class="tab-badge">${confirmed}</span>` : ''}
              </button>
            `}
          </nav>
        </header>

        <main class="page-main" id="page-content"></main>
      </div>
    `;

    document.getElementById('logout-btn').addEventListener('click', () => {
      activeTab = 0;
      modalDoctor = null;
      selectedDoctorId = null;
      const modalRoot = document.getElementById('modal-root');
      if (modalRoot) modalRoot.innerHTML = '';
      appState.logout();
    });

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      appState.toggleTheme();
    });

    root.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = parseInt(btn.getAttribute('data-tab'), 10);
        render();
      });
    });

    const content = document.getElementById('page-content');
    if (isDoc) {
      if (activeTab === 0) renderDoctorDashboard(content);
      else renderDoctorProfile(content);
    } else {
      if (activeTab === 0) renderSearchScreen(content);
      else renderPortalScreen(content);
    }
  }

  // ─── Root Render ────────────────────────────────────────────────────────
  function render() {
    syncThemeAttribute();
    const root = document.getElementById('app-root');
    if (!root) return;

    if (!appState.currentUser) {
      renderAuthScreen(root);
    } else {
      renderMainShell(root);
      if (modalDoctor) {
        renderBookingModal();
      }
    }
  }

  // Global escape key to close modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalDoctor) {
      closeBookingModal();
    }
  });

  // Subscribe & boot
  appState.subscribe(render);
  window.addEventListener('DOMContentLoaded', async () => {
    syncThemeAttribute();
    await appState.init();
    render();
  });
})();
