/* ============================================================
   dashboard.js — Renders all 5 role dashboards
   ============================================================ */

/* ============================================================
   SUPER ADMIN DASHBOARD
   ============================================================ */
function renderAdminDashboard() {
  const rooms     = getData(LS.rooms)     || [];
  const employees = getData(LS.employees) || [];
  const guests    = getData(LS.guests)    || [];

  const totalRevenue  = SEED_REVENUE.reduce((s, r) => s + r.revenue, 0);
  const available     = rooms.filter(r => r.status === 'available').length;
  const occupied      = rooms.filter(r => r.status === 'occupied').length;
  const occupancyRate = Math.round((occupied / rooms.length) * 100);

  // Stat cards
  document.getElementById('admin-stat-revenue').textContent  = '$0';
  document.getElementById('admin-stat-guests').textContent   = '0';
  document.getElementById('admin-stat-employees').textContent= '0';
  document.getElementById('admin-stat-occupancy').textContent= '0%';
  document.getElementById('admin-stat-available').textContent= '0';

  setTimeout(() => {
    animateCounter(document.getElementById('admin-stat-revenue'),   totalRevenue,   '$');
    animateCounter(document.getElementById('admin-stat-guests'),    guests.length);
    animateCounter(document.getElementById('admin-stat-employees'), employees.length);
    const occEl = document.getElementById('admin-stat-occupancy');
    animateCounter(occEl, occupancyRate, '', '%');
    animateCounter(document.getElementById('admin-stat-available'), available);
  }, 100);

  renderAdminRooms();
  renderAdminEmployees();
  renderAdminGuests();
  renderAdminCharts();
}

function renderAdminCharts() {
  // Revenue chart
  const rCtx = document.getElementById('revenue-chart');
  if (rCtx) {
    if (window._revenueChart) window._revenueChart.destroy();
    window._revenueChart = new Chart(rCtx, {
      type: 'line',
      data: {
        labels: SEED_REVENUE.map(r => r.month),
        datasets: [{
          label: 'Revenue ($)',
          data: SEED_REVENUE.map(r => r.revenue),
          borderColor: '#D4AF37',
          backgroundColor: 'rgba(212,175,55,0.08)',
          borderWidth: 2,
          pointBackgroundColor: '#D4AF37',
          pointRadius: 4,
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color:'rgba(255,255,255,0.04)' }, ticks: { color:'#7D8590', font:{size:10} } },
          y: { grid: { color:'rgba(255,255,255,0.04)' }, ticks: { color:'#7D8590', font:{size:10},
               callback: v => '$' + (v/1000).toFixed(0) + 'k' } }
        }
      }
    });
  }

  // Occupancy doughnut
  const oCtx = document.getElementById('occupancy-chart');
  if (oCtx) {
    const rooms = getData(LS.rooms) || [];
    const counts = {
      available: rooms.filter(r=>r.status==='available').length,
      occupied:  rooms.filter(r=>r.status==='occupied').length,
      reserved:  rooms.filter(r=>r.status==='reserved').length
    };
    if (window._occupancyChart) window._occupancyChart.destroy();
    window._occupancyChart = new Chart(oCtx, {
      type: 'doughnut',
      data: {
        labels: ['Available','Occupied','Reserved'],
        datasets: [{
          data: [counts.available, counts.occupied, counts.reserved],
          backgroundColor: ['#2EA043','#D4AF37','#388BFD'],
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: {
            position:'bottom',
            labels: { color:'#7D8590', padding:16, font:{size:11}, boxWidth:10 }
          }
        }
      }
    });
  }
}

function renderAdminRooms() {
  const rooms = getData(LS.rooms) || [];
  const tbody = document.getElementById('admin-rooms-tbody');
  if (!tbody) return;
  tbody.innerHTML = rooms.map(r => `
    <tr>
      <td><strong>${r.number}</strong></td>
      <td><span class="badge badge-${r.type.toLowerCase()}">${r.type}</span></td>
      <td>Floor ${r.floor}</td>
      <td>$${r.price}/night</td>
      <td>${r.capacity} guests</td>
      <td><span class="badge badge-${r.status}">${r.status}</span></td>
    </tr>
  `).join('');
}

function renderAdminEmployees(filter = '') {
  const employees = getData(LS.employees) || [];
  const tbody = document.getElementById('admin-employees-tbody');
  if (!tbody) return;
  const filtered = filter
    ? employees.filter(e => e.name.toLowerCase().includes(filter) ||
                            e.department.toLowerCase().includes(filter) ||
                            e.role.toLowerCase().includes(filter))
    : employees;
  tbody.innerHTML = filtered.map(e => `
    <tr>
      <td>${e.id}</td>
      <td><strong>${e.name}</strong></td>
      <td>${e.department}</td>
      <td>${e.role}</td>
      <td>$${e.salary.toLocaleString()}/mo</td>
      <td><span class="badge badge-${e.status === 'active' ? 'available' : 'reserved'}">${e.status}</span></td>
    </tr>
  `).join('');
  if (!filtered.length) tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:32px">No employees found</td></tr>`;
}

function renderAdminGuests(filter = '') {
  const guests = getData(LS.guests) || [];
  const rooms  = getData(LS.rooms)  || [];
  const tbody  = document.getElementById('admin-guests-tbody');
  if (!tbody) return;
  const filtered = filter
    ? guests.filter(g => g.name.toLowerCase().includes(filter) ||
                         g.email.toLowerCase().includes(filter))
    : guests;
  tbody.innerHTML = filtered.map(g => {
    const room = rooms.find(r => r.id === g.roomId);
    return `
      <tr>
        <td><strong>${g.name}</strong></td>
        <td>${g.email}</td>
        <td>${g.phone}</td>
        <td>${room ? 'Room ' + room.number : '—'}</td>
        <td>${g.checkIn}</td>
        <td>${g.checkOut}</td>
      </tr>
    `;
  }).join('');
  if (!filtered.length) tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:32px">No guests found</td></tr>`;
}

/* ============================================================
   MANAGER DASHBOARD
   ============================================================ */
function renderManagerOverview() {
  const rooms     = getData(LS.rooms)     || [];
  const employees = getData(LS.employees) || [];

  const available = rooms.filter(r => r.status === 'available').length;
  const occupied  = rooms.filter(r => r.status === 'occupied').length;

  document.getElementById('mgr-stat-available').textContent = '0';
  document.getElementById('mgr-stat-occupied').textContent  = '0';
  document.getElementById('mgr-stat-employees').textContent = '0';

  setTimeout(() => {
    animateCounter(document.getElementById('mgr-stat-available'),  available);
    animateCounter(document.getElementById('mgr-stat-occupied'),   occupied);
    animateCounter(document.getElementById('mgr-stat-employees'),  employees.length);
  }, 100);

  renderManagerRooms();
  renderManagerEmployees();
}

function renderManagerRooms(filter = '') {
  const rooms = getData(LS.rooms) || [];
  const filtered = filter && filter !== 'all'
    ? rooms.filter(r => r.status === filter)
    : rooms;
  const tbody = document.getElementById('mgr-rooms-tbody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map(r => `
    <tr>
      <td><strong>${r.number}</strong></td>
      <td><span class="badge badge-${r.type.toLowerCase()}">${r.type}</span></td>
      <td>$${r.price}/night</td>
      <td>
        <select class="status-select" onchange="updateRoomStatus('${r.id}', this.value)">
          <option value="available" ${r.status==='available'?'selected':''}>Available</option>
          <option value="occupied"  ${r.status==='occupied' ?'selected':''}>Occupied</option>
          <option value="reserved"  ${r.status==='reserved' ?'selected':''}>Reserved</option>
        </select>
      </td>
    </tr>
  `).join('');
  if (!filtered.length) tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:32px">No rooms match this filter</td></tr>`;
}

function updateRoomStatus(roomId, newStatus) {
  const rooms = getData(LS.rooms) || [];
  const idx   = rooms.findIndex(r => r.id === roomId);
  if (idx === -1) return;
  rooms[idx].status = newStatus;
  saveData(LS.rooms, rooms);
  showToast(`Room ${rooms[idx].number} set to ${newStatus}`, 'success');
  // Refresh all room tables that exist
  renderManagerRooms();
  renderAdminRooms();
}

function renderManagerEmployees(filter = '') {
  const employees = getData(LS.employees) || [];
  const filtered  = filter
    ? employees.filter(e => e.name.toLowerCase().includes(filter) ||
                            e.department.toLowerCase().includes(filter))
    : employees;
  const tbody = document.getElementById('mgr-employees-tbody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map(e => `
    <tr>
      <td><strong>${e.name}</strong></td>
      <td>${e.department}</td>
      <td>${e.role}</td>
      <td>$${e.salary.toLocaleString()}/mo</td>
      <td><span class="badge badge-${e.status==='active'?'available':'reserved'}">${e.status}</span></td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="deleteEmployee('${e.id}')">Remove</button>
      </td>
    </tr>
  `).join('');
  if (!filtered.length) tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:32px">No employees found</td></tr>`;
}

function deleteEmployee(id) {
  if (!confirm('Remove this employee?')) return;
  const employees = getData(LS.employees) || [];
  const filtered  = employees.filter(e => e.id !== id);
  saveData(LS.employees, filtered);
  renderManagerEmployees();
  showToast('Employee removed', 'warning');
}

/* ── Add Employee Modal ── */
function openAddEmployeeModal() {
  document.getElementById('modal-add-employee').classList.add('open');
}

function closeAddEmployeeModal() {
  document.getElementById('modal-add-employee').classList.remove('open');
  document.getElementById('form-add-employee').reset();
}

function submitAddEmployee() {
  const name   = document.getElementById('emp-name').value.trim();
  const dept   = document.getElementById('emp-dept').value;
  const role   = document.getElementById('emp-role').value.trim();
  const salary = parseInt(document.getElementById('emp-salary').value);

  if (!name || !dept || !role || !salary) {
    showToast('Please fill in all fields', 'warning');
    return;
  }

  const employees = getData(LS.employees) || [];
  const newId     = 'e' + (employees.length + 1 + Date.now() % 1000);
  const username  = name.toLowerCase().replace(/\s+/g,'') + Math.floor(Math.random()*99);

  employees.push({
    id: newId, name, department: dept, role, salary,
    username, password: 'demo123', status: 'active'
  });

  saveData(LS.employees, employees);
  closeAddEmployeeModal();
  renderManagerEmployees();
  showToast(`${name} added successfully`, 'success');
}

/* ============================================================
   RECEPTIONIST DASHBOARD
   ============================================================ */
function renderReceptionDashboard() {
  const rooms  = getData(LS.rooms)  || [];
  const guests = getData(LS.guests) || [];

  const available = rooms.filter(r => r.status === 'available').length;
  const occupied  = rooms.filter(r => r.status === 'occupied').length;

  document.getElementById('rec-stat-total').textContent    = '0';
  document.getElementById('rec-stat-available').textContent= '0';
  document.getElementById('rec-stat-occupied').textContent = '0';

  setTimeout(() => {
    animateCounter(document.getElementById('rec-stat-total'),     rooms.length);
    animateCounter(document.getElementById('rec-stat-available'), available);
    animateCounter(document.getElementById('rec-stat-occupied'),  occupied);
  }, 100);

  renderGuestList();
  populateRoomDropdown();
}

function renderGuestList(filter = '') {
  const guests = getData(LS.guests) || [];
  const rooms  = getData(LS.rooms)  || [];
  const tbody  = document.getElementById('rec-guests-tbody');
  if (!tbody) return;
  const filtered = filter
    ? guests.filter(g => g.name.toLowerCase().includes(filter) ||
                         g.email.toLowerCase().includes(filter))
    : guests;
  tbody.innerHTML = filtered.map(g => {
    const room = rooms.find(r => r.id === g.roomId);
    return `
      <tr>
        <td><strong>${g.name}</strong></td>
        <td>${g.email}</td>
        <td>${g.phone}</td>
        <td>${room ? 'Room ' + room.number : '—'}</td>
        <td>${g.checkIn}</td>
        <td>${g.checkOut}</td>
      </tr>
    `;
  }).join('');
  if (!filtered.length) tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:32px">No guests found</td></tr>`;
}

function populateRoomDropdown() {
  const rooms = getData(LS.rooms) || [];
  const select = document.getElementById('reg-room');
  if (!select) return;
  const available = rooms.filter(r => r.status === 'available');
  select.innerHTML = `<option value="">Select a room</option>` +
    available.map(r => `<option value="${r.id}">Room ${r.number} — ${r.type} ($${r.price}/night)</option>`).join('');
}

function submitGuestRegistration() {
  const name     = document.getElementById('reg-name').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const phone    = document.getElementById('reg-phone').value.trim();
  const checkIn  = document.getElementById('reg-checkin').value;
  const checkOut = document.getElementById('reg-checkout').value;
  const roomId   = document.getElementById('reg-room').value;

  if (!name || !email || !phone || !checkIn || !checkOut || !roomId) {
    showToast('Please fill in all fields', 'warning');
    return;
  }

  if (checkOut <= checkIn) {
    showToast('Check-out must be after check-in', 'error');
    return;
  }

  const guests  = getData(LS.guests)  || [];
  const rooms   = getData(LS.rooms)   || [];
  const newId   = 'g' + (guests.length + 1 + Date.now() % 1000);

  guests.push({ id: newId, name, email, phone, roomId, checkIn, checkOut, username:'', password:'' });
  saveData(LS.guests, guests);

  // Mark room occupied
  const roomIdx = rooms.findIndex(r => r.id === roomId);
  if (roomIdx !== -1) {
    rooms[roomIdx].status = 'occupied';
    saveData(LS.rooms, rooms);
  }

  const room = rooms.find(r => r.id === roomId);
  document.getElementById('form-guest-reg').reset();
  populateRoomDropdown();
  renderGuestList();
  renderReceptionDashboard();

  showToast(`${name} registered — Room ${room ? room.number : ''}`, 'success');
  showSection('page-rec-guests');
}

/* ============================================================
   EMPLOYEE DASHBOARD
   ============================================================ */
function renderEmployeeProfile() {
  const session   = JSON.parse(sessionStorage.getItem('session') || 'null');
  const employees = getData(LS.employees) || [];
  const emp       = employees.find(e => e.name === session.name);

  const container = document.getElementById('emp-profile-content');
  if (!container) return;

  if (!emp) {
    container.innerHTML = `<p style="color:var(--text-muted)">Profile not found.</p>`;
    return;
  }

  container.innerHTML = `
    <div class="profile-card animate-in">
      <div class="profile-avatar">${getInitials(emp.name)}</div>
      <div class="profile-name">${emp.name}</div>
      <div class="profile-meta">${emp.role} · ${emp.department}</div>
      <span class="badge badge-${emp.status==='active'?'available':'reserved'}">${emp.status}</span>
      <div class="profile-grid" style="margin-top:20px">
        <div class="profile-field">
          <label>Department</label>
          <span>${emp.department}</span>
        </div>
        <div class="profile-field">
          <label>Position</label>
          <span>${emp.role}</span>
        </div>
        <div class="profile-field">
          <label>Monthly Salary</label>
          <span>$${emp.salary.toLocaleString()}</span>
        </div>
        <div class="profile-field">
          <label>Status</label>
          <span>${emp.status}</span>
        </div>
        <div class="profile-field">
          <label>Username</label>
          <span style="font-family:var(--font-mono);font-size:0.82rem">${emp.username}</span>
        </div>
        <div class="profile-field">
          <label>Contact</label>
          <span>${emp.username}@luxurystay.com</span>
        </div>
      </div>
    </div>
    <div class="profile-card animate-in" style="max-width:500px;margin-top:16px">
      <p style="font-size:0.8rem;color:var(--text-muted);line-height:1.7">
        🏨 <strong>Luxury Stay Hotel</strong> — Thank you for your dedication and service.<br>
        Your contributions help us deliver exceptional guest experiences every day.
      </p>
    </div>
  `;
}

/* ============================================================
   GUEST DASHBOARD
   ============================================================ */
function renderGuestReservation() {
  const session = JSON.parse(sessionStorage.getItem('session') || 'null');
  const guests  = getData(LS.guests) || [];
  const rooms   = getData(LS.rooms)  || [];

  const guest = guests.find(g => g.name === session.name);
  const container = document.getElementById('guest-reservation-content');
  if (!container) return;

  if (!guest) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛏️</div>
        <p>You have no active reservation.</p>
        <p style="margin-top:8px;font-size:0.8rem">Please contact the front desk to make a booking.</p>
      </div>`;
    return;
  }

  const room   = rooms.find(r => r.id === guest.roomId);
  const nights = room ? Math.max(1, Math.round(
    (new Date(guest.checkOut) - new Date(guest.checkIn)) / 86400000
  )) : 0;
  const total = room ? (nights * room.price) : 0;
  const today = new Date().toISOString().split('T')[0];
  const isActive = guest.checkIn <= today && today <= guest.checkOut;

  container.innerHTML = `
    <div class="reservation-card animate-in">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:16px">
        <div>
          <div class="reservation-room">Room ${room ? room.number : '—'}</div>
          <div style="font-size:0.8rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em">
            ${room ? room.type : ''} · Floor ${room ? room.floor : '—'}
          </div>
        </div>
        <span class="badge ${isActive ? 'badge-available' : 'badge-reserved'}">
          ${isActive ? '● Active' : 'Upcoming'}
        </span>
      </div>

      <div class="profile-grid">
        <div class="profile-field">
          <label>Guest</label>
          <span>${guest.name}</span>
        </div>
        <div class="profile-field">
          <label>Contact</label>
          <span>${guest.phone}</span>
        </div>
        <div class="profile-field">
          <label>Check-in</label>
          <span>${guest.checkIn}</span>
        </div>
        <div class="profile-field">
          <label>Check-out</label>
          <span>${guest.checkOut}</span>
        </div>
        <div class="profile-field">
          <label>Duration</label>
          <span>${nights} night${nights !== 1 ? 's' : ''}</span>
        </div>
        <div class="profile-field">
          <label>Rate</label>
          <span>$${room ? room.price : '—'}/night</span>
        </div>
      </div>

      <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border);
                  display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:0.78rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em">Total Estimated</span>
        <span style="font-family:var(--font-display);font-size:1.6rem;font-weight:700;color:var(--gold)">
          $${total.toLocaleString()}
        </span>
      </div>
    </div>

    <div class="profile-card animate-in" style="max-width:480px;margin-top:16px;background:var(--gold-subtle);border-color:rgba(212,175,55,0.2)">
      <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.8">
        🛎️ Need anything? Our concierge team is available 24/7.<br>
        🍽️ In-room dining available from 6am – midnight.<br>
        🌐 Complimentary WiFi: <strong style="color:var(--gold);font-family:var(--font-mono)">LuxuryStay_Guest</strong>
      </p>
    </div>
  `;
}
