/* ============================================================
   auth.js — Login, logout, session management
   ============================================================ */

function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const errorEl  = document.getElementById('login-error');

  if (!username || !password) {
    errorEl.textContent = 'Please enter both username and password.';
    return;
  }

  const users = getData(LS.users) || [];
  const user  = users.find(u => u.username === username && u.password === password);

  if (!user) {
    errorEl.textContent = 'Invalid credentials. Please try again.';
    document.getElementById('login-card').style.animation = 'none';
    document.getElementById('login-card').offsetHeight;
    document.getElementById('login-card').style.animation = 'shake 0.35s ease';
    return;
  }

  errorEl.textContent = '';

  const session = { userId: user.id, role: user.role, name: user.name };
  sessionStorage.setItem('session', JSON.stringify(session));

  showApp(session);
  routeToDashboard(user.role);
  showToast(`Welcome back, ${user.name.split(' ')[0]}! 👋`, 'success');
}

function logout() {
  sessionStorage.removeItem('session');
  location.reload();
}

function routeToDashboard(role) {
  const defaults = {
    super_admin:  'page-admin-dashboard',
    manager:      'page-mgr-overview',
    receptionist: 'page-rec-dashboard',
    employee:     'page-emp-profile',
    guest:        'page-guest-reservation'
  };
  const target = defaults[role] || 'page-admin-dashboard';
  showSection(target);

  // Render the correct dashboard content
  if (role === 'super_admin')  renderAdminDashboard();
  if (role === 'manager')      renderManagerOverview();
  if (role === 'receptionist') renderReceptionDashboard();
  if (role === 'employee')     renderEmployeeProfile();
  if (role === 'guest')        renderGuestReservation();
}

/* ── Fill credentials on role card click ── */
function useCredentials(username, password) {
  document.getElementById('username').value = username;
  document.getElementById('password').value = password;
  document.getElementById('login-error').textContent = '';
  // Give visual feedback
  document.getElementById('username').focus();
  showToast('Credentials filled — click Sign In', 'info');
}

/* ── Password toggle ── */
function togglePassword() {
  const input = document.getElementById('password');
  const btn   = document.getElementById('pw-toggle');
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

/* ── Enter key on login form ── */
document.addEventListener('DOMContentLoaded', () => {
  const fields = ['username','password'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') login(); });
  });
});

/* ── Shake animation ── */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-5px); }
    80%      { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);
