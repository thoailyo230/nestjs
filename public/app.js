const tokenKey = 'demo_access_token';

const loginForm = document.getElementById('loginForm');
const createUserForm = document.getElementById('createUserForm');
const loginResult = document.getElementById('loginResult');
const createResult = document.getElementById('createResult');
const dashboardStats = document.getElementById('dashboardStats');
const recentUsers = document.getElementById('recentUsers');
const usersTbody = document.getElementById('usersTbody');
const btnRefreshUsers = document.getElementById('btnRefreshUsers');
const btnLogout = document.getElementById('btnLogout');

function getToken() {
  return localStorage.getItem(tokenKey);
}

function setToken(token) {
  localStorage.setItem(tokenKey, token);
}

function clearToken() {
  localStorage.removeItem(tokenKey);
}

async function requestJson(url, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.message || `HTTP ${response.status}`;
    throw new Error(Array.isArray(message) ? message.join(', ') : message);
  }

  return data;
}

async function loadDashboard() {
  try {
    const data = await requestJson('/api/web/dashboard?recent=5');
    dashboardStats.textContent = `Total users: ${data.stats.totalUsers}`;
    recentUsers.innerHTML = '';

    for (const user of data.recentUsers) {
      const li = document.createElement('li');
      li.textContent = `${user.fullName} (${user.email})`;
      recentUsers.appendChild(li);
    }
  } catch (error) {
    dashboardStats.textContent = `Dashboard error: ${error.message}`;
    recentUsers.innerHTML = '';
  }
}

async function loadUsers() {
  try {
    const data = await requestJson('/api/users?page=1&limit=10');
    usersTbody.innerHTML = '';

    for (const user of data.items || []) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${user.id}</td>
        <td>${user.email}</td>
        <td>${user.fullName}</td>
        <td>${user.role || ''}</td>
      `;
      usersTbody.appendChild(tr);
    }
  } catch (error) {
    usersTbody.innerHTML = `<tr><td colspan="4">${error.message}</td></tr>`;
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const data = await requestJson('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (data.access_token) {
      setToken(data.access_token);
    }

    loginResult.textContent = JSON.stringify(data, null, 2);
    await Promise.all([loadDashboard(), loadUsers()]);
  } catch (error) {
    loginResult.textContent = error.message;
  }
});

createUserForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    email: document.getElementById('userEmail').value,
    password: document.getElementById('userPassword').value,
    fullName: document.getElementById('userFullName').value,
    role: document.getElementById('userRole').value || undefined,
  };

  try {
    const data = await requestJson('/api/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    createResult.textContent = JSON.stringify(data, null, 2);
    createUserForm.reset();
    await Promise.all([loadDashboard(), loadUsers()]);
  } catch (error) {
    createResult.textContent = error.message;
  }
});

btnRefreshUsers.addEventListener('click', async () => {
  await loadUsers();
});

btnLogout.addEventListener('click', () => {
  clearToken();
  loginResult.textContent = 'Logged out';
});

Promise.all([loadDashboard(), loadUsers()]);
