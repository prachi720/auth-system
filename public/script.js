const authSection = document.getElementById('authSection');
const dashboardSection = document.getElementById('dashboardSection');
const alertBox = document.getElementById('alertBox');

function showAlert(msg, type = 'error') {
  alertBox.textContent = msg;
  alertBox.className = `alert alert-${type}`;
}

function switchMode(mode) {
  alertBox.classList.add('hidden');
  if (mode === 'login') {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginTab').classList.add('active');
    document.getElementById('registerTab').classList.remove('active');
  } else {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
    document.getElementById('loginTab').classList.remove('active');
    document.getElementById('registerTab').classList.add('active');
  }
}

document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    username: document.getElementById('regUsername').value,
    email: document.getElementById('regEmail').value,
    password: document.getElementById('regPassword').value
  };

  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();

  if (!res.ok) {
    showAlert(data.error, 'error');
  } else {
    e.target.reset();
    switchMode('login');
    showAlert(data.message, 'success');
  }
});

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    email: document.getElementById('loginEmail').value,
    password: document.getElementById('loginPassword').value
  };

  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();

  if (!res.ok) {
    showAlert(data.error, 'error');
  } else {
    localStorage.setItem('authToken', data.token);
    e.target.reset();
    loadDashboard();
  }
});

async function loadDashboard() {
  const token = localStorage.getItem('authToken');
  if (!token) return;

  const res = await fetch('/api/auth/dashboard', {
    headers: { 'Authorization': `Bearer ${token}` }
  });

  if (!res.ok) {
    localStorage.removeItem('authToken');
    return;
  }

  const data = await res.json();
  authSection.classList.add('hidden');
  dashboardSection.classList.remove('hidden');
  document.getElementById('welcomeText').textContent = data.message;
  document.getElementById('dashUserId').textContent = `#${data.user.id}`;
  document.getElementById('dashEmail').textContent = data.user.email;
  document.getElementById('secretMessage').textContent = data.secretNote;
}

function logout() {
  localStorage.removeItem('authToken');
  dashboardSection.classList.add('hidden');
  authSection.classList.remove('hidden');
  showAlert('You have been logged out safely.', 'success');
}

loadDashboard();
