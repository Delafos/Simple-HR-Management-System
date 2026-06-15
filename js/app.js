/* ============================================================
   app.js — Bootstrap, data helpers, theme, shell rendering
   ============================================================ */

const LS = {
  users:     'ls_users',
  employees: 'ls_employees',
  rooms:     'ls_rooms',
  guests:    'ls_guests',
  theme:     'ls_theme'
};

/* ── Data helpers ── */
function getData(key)        { return JSON.parse(localStorage.getItem(key) || 'null'); }
function saveData(key, arr)  { localStorage.setItem(key, JSON.stringify(arr)); }

function initData() {
  if (!getData(LS.users))     saveData(LS.users,     SEED_USERS);
  if (!getData(LS.employees)) saveData(LS.employees, SEED_EMPLOYEES);
  if (!getData(LS.rooms))     saveData(LS.rooms,     SEED_ROOMS);
  if (!getData(LS.guests))    saveData(LS.guests,    SEED_GUESTS);
}

/* ── Theme ── */
function applyTheme(t) {
  document.body.classList.toggle('theme-light', t === 'light');
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = t === 'light' ? '🌙' : '☀️';
}

function toggleTheme() {
  const current = localStorage.getItem(LS.theme) || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem(LS.theme, next);
  applyTheme(next);
}

/* ── Section visibility ── */
function showSection(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('active');
    el.querySelectorAll('.stat-card').forEach((c, i) => {
      c.style.animation = 'none';
      c.offsetHeight;
      c.style.animation = `fadeUp 0.35s ease-out ${i * 0.06}s both`;
    });
  }
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.section === id);
  });
  const title = el ? (el.dataset.title || '') : '';
  const titleEl = document.getElementById('page-title');
  if (titleEl) titleEl.textContent = title;
}

/* ── Toast notifications ── */
function showToast(msg, type = 'info') {
  const icons = { success:'✓', error:'✕', warning:'⚠', info:'ℹ' };
  const container = document.getElementById('toast-container');
  if (!container) return;
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${msg}</span>`;
  container.appendChild(t);
  setTimeout(() => {
    t.classList.add('removing');
    setTimeout(() => t.remove(), 220);
  }, 3200);
}

/* ── Initials avatar ── */
function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
}

/* ── Sidebar HTML ── */
function buildSidebar(role, name) {
  const navsByRole = {
    super_admin: [
      { icon:'📊', label:'Dashboard',  section:'page-admin-dashboard' },
      { icon:'🛏️', label:'Rooms',       section:'page-admin-rooms' },
      { icon:'👥', label:'Employees',   section:'page-admin-employees' },
      { icon:'🧳', label:'Guests',      section:'page-admin-guests' }
    ],
    manager: [
      { icon:'📋', label:'Overview',   section:'page-mgr-overview' },
      { icon:'🛏️', label:'Rooms',      section:'page-mgr-rooms' },
      { icon:'👥', label:'Employees',  section:'page-mgr-employees' }
    ],
    receptionist: [
      { icon:'📋', label:'Dashboard',  section:'page-rec-dashboard' },
      { icon:'📝', label:'Register Guest', section:'page-rec-register' },
      { icon:'🧳', label:'Guest List', section:'page-rec-guests' }
    ],
    employee: [
      { icon:'👤', label:'My Profile', section:'page-emp-profile' }
    ],
    guest: [
      { icon:'🛎️', label:'My Reservation', section:'page-guest-reservation' }
    ]
  };

  const navItems = (navsByRole[role] || []).map(n => `
    <button class="nav-item" data-section="${n.section}" onclick="showSection('${n.section}')">
      <span class="nav-icon">${n.icon}</span>
      <span>${n.label}</span>
    </button>
  `).join('');

  return `
    <div class="sidebar-header">
      <div class="sidebar-logo">
        <h2>Luxury Stay</h2>
        <p>Hotel Management</p>
      </div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-label">Navigation</div>
      ${navItems}
    </nav>
    <div class="sidebar-footer">
      <div class="sidebar-user">
        <div class="user-avatar">${getInitials(name)}</div>
        <div class="user-info">
          <div class="user-name">${name}</div>
          <span class="user-role-badge badge-${role}">${role.replace('_',' ')}</span>
        </div>
      </div>
    </div>
  `;
}

/* ── Topbar HTML ── */
function buildTopbar() {
  return `
    <button id="mobile-menu-btn" onclick="toggleSidebar()" title="Menu">☰</button>
    <div class="topbar-title" id="page-title">Dashboard</div>
    <div class="topbar-actions">
      <button class="icon-btn" id="theme-toggle" onclick="toggleTheme()" title="Toggle theme">☀️</button>
      <button class="icon-btn" onclick="logout()" title="Sign out">⎋ Sign Out</button>
    </div>
  `;
}

/* ── Mobile sidebar ── */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.querySelector('.sidebar-overlay').classList.toggle('open');
}

/* ── Counter-up animation ── */
function animateCounter(el, target, prefix = '', suffix = '') {
  const start = performance.now();
  const duration = 1100;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.round(easeOut(progress) * target);
    el.textContent = prefix + value.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ── Show/hide app shell ── */
function showApp(session) {
  document.getElementById('login-section').style.display = 'none';
  const appSection = document.getElementById('app-section');
  appSection.style.display = 'flex';

  document.getElementById('sidebar').innerHTML = buildSidebar(session.role, session.name);
  document.getElementById('topbar').innerHTML  = buildTopbar();

  applyTheme(localStorage.getItem(LS.theme) || 'dark');

  // Overlay click closes sidebar
  document.querySelector('.sidebar-overlay').addEventListener('click', toggleSidebar);
}

/* ── DOMContentLoaded ── */
document.addEventListener('DOMContentLoaded', () => {
  initData();
  applyTheme(localStorage.getItem(LS.theme) || 'dark');

  const session = JSON.parse(sessionStorage.getItem('session') || 'null');
  if (session) {
    showApp(session);
    routeToDashboard(session.role);
  }
});
