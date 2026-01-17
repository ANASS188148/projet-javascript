
// Main Application Entry
import { checkSession } from './auth.js';
import { renderSidebar } from './layout.js';
import { initI18n } from './i18n.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Initialize Internationalization
    window.i18n = await initI18n();

    // Check Auth State
    const user = checkSession();

    if (user) {
        showMainApp(user);
    } else {
        showLogin();
    }
});

export function showLogin() {
    const authView = document.getElementById('auth-view');
    const mainView = document.getElementById('main-view');

    authView.classList.remove('hidden');
    mainView.classList.add('hidden');

    // Inject Login Form
    authView.innerHTML = `
        <div class="login-card">
            <div class="login-title">
                <i class="fa-solid fa-book-open"></i> <br>
                Gestion Bibliothèque
            </div>
            <form id="login-form">
                <div class="form-group">
                    <label>Identifiant</label>
                    <input type="text" id="username" class="form-input" placeholder="admin" required>
                </div>
                <div class="form-group">
                    <label>Mot de passe</label>
                    <input type="password" id="password" class="form-input" placeholder="admin" required>
                </div>
                <div id="login-error" style="color:red; margin-bottom:10px; display:none;">
                    Identifiants incorrects
                </div>
                <button type="submit" class="btn-primary">Se connecter</button>
            </form>
        </div>
    `;

    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        import('./auth.js').then(auth => auth.handleLogin(e));
    });
}

export function showMainApp(user) {
    document.getElementById('auth-view').classList.add('hidden');
    document.getElementById('main-view').classList.remove('hidden');

    renderSidebar();

    // Load Dashboard by default
    import('./dashboard.js').then(d => d.renderDashboard());
}
