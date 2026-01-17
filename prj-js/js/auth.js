
import { showLogin, showMainApp } from './main.js';

export function checkSession() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

export function handleLogin(e) {
    const userIn = document.getElementById('username').value;
    const passIn = document.getElementById('password').value;
    const errorMsg = document.getElementById('login-error');

    // Static Admin/Admin
    if (userIn === 'admin' && passIn === 'admin') {
        const userObj = { name: 'Admin User', role: 'admin' };
        localStorage.setItem('user', JSON.stringify(userObj));
        showMainApp(userObj);
    } else {
        errorMsg.style.display = 'block';
    }
}

export function logout() {
    localStorage.removeItem('user');
    showLogin();
}
