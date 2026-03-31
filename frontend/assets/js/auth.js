// Configuration
const API_URL = 'http://localhost:5000/api';

// Check Auth Status on Page Load
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
});

function updateAuthUI() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    const authButtons = document.getElementById('authButtons');
    const userProfile = document.getElementById('userProfile');
    const userName = document.getElementById('userName');
    const myBookingsNav = document.getElementById('myBookingsNav');

    if (token && user) {
        if (authButtons) authButtons.classList.add('d-none');
        if (userProfile) {
            userProfile.classList.remove('d-none');
            userName.innerText = `Hello, ${user.name.split(' ')[0]}`;
        }
        if (myBookingsNav) myBookingsNav.classList.remove('d-none');
        
        // Admin Sidebar check
        const adminSidebarLink = document.getElementById('adminSidebarLink');
        if (adminSidebarLink && user.role === 'admin') {
            adminSidebarLink.classList.remove('d-none');
        }
    } else {
        if (authButtons) authButtons.classList.remove('d-none');
        if (userProfile) userProfile.classList.add('d-none');
        if (myBookingsNav) myBookingsNav.classList.add('d-none');
    }
}

// Login
async function login(email, password) {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.data));
            window.location.href = data.data.role === 'admin' ? 'admin/dashboard.html' : 'index.html';
        } else {
            alert(data.message || 'Login failed');
        }
    } catch (err) {
        console.error('Login error:', err);
        alert('Something went wrong. Is the backend running?');
    }
}

// Register
async function register(userData) {
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const data = await response.json();
        if (data.success) {
            alert('Registration successful! Please login.');
            window.location.href = 'login.html';
        } else {
            alert(data.message || 'Registration failed');
        }
    } catch (err) {
        console.error('Registration error:', err);
        alert('Something went wrong. Is the backend running?');
    }
}

// Logout
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

// Protect Routes (Simple Client-side Check)
function checkAuth(roleRequired = 'user') {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!token || !user) {
        window.location.href = '/login.html';
        return false;
    }

    if (roleRequired === 'admin' && user.role !== 'admin') {
        window.location.href = '/index.html';
        return false;
    }
    return true;
}
