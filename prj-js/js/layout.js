
import { logout } from './auth.js';
import { t, setLanguage } from './i18n.js';

export function renderSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    // Define menu items
    const menuItems = [
        { id: 'dashboard', icon: 'fa-chart-line', label: 'dashboard' },
        { id: 'books', icon: 'fa-book', label: 'books' },
        { id: 'members', icon: 'fa-users', label: 'members' },
        { id: 'loans', icon: 'fa-hand-holding', label: 'loans' },
        { id: 'authors', icon: 'fa-pen-nib', label: 'authors' },
        { id: 'users', icon: 'fa-user-cog', label: 'users' },
    ];

    const generateMenu = () => menuItems.map(item => `
        <li class="nav-item">
            <a href="#${item.id}" class="nav-link" data-target="${item.id}">
                <i class="fa-solid ${item.icon}"></i>
                <span>${t(item.label)}</span>
            </a>
        </li>
    `).join('');

    sidebar.innerHTML = `
        <div class="sidebar-brand">
            <i class="fa-solid fa-book-open"></i>
            <span>${t('title')}</span>
        </div>
        <ul class="nav-links">
            ${generateMenu()}
        </ul>
    `;

    // Re-attach event listeners for navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            handleNavigation(target);
        });
    });
}

export function renderNavbar() {
    const navbar = document.getElementById('navbar');
    const user = JSON.parse(localStorage.getItem('user')) || { name: 'Admin' };

    navbar.innerHTML = `
        <div class="nav-left">
            <button id="sidebar-toggle" style="background:none; border:none; cursor:pointer; font-size:1.2rem;">
                <i class="fa-solid fa-bars"></i>
            </button>
        </div>
        <div class="nav-right">
            <div class="lang-switcher">
                <select id="lang-select" style="padding:5px; border-radius:5px;">
                    <option value="fr">Français</option>
                    <option value="en">English</option>
                    <option value="ar">العربية</option>
                </select>
            </div>
            <div class="user-profile">
                <span><i class="fa-solid fa-user-circle"></i> ${user.name}</span>
                <button id="logout-btn" style="margin-left:10px; padding:5px 10px; cursor:pointer;" class="btn-primary">
                    ${t('logout')}
                </button>
            </div>
        </div>
    `;

    // Listeners
    document.getElementById('logout-btn').addEventListener('click', logout);

    const langSelect = document.getElementById('lang-select');
    langSelect.value = localStorage.getItem('lang') || 'fr';
    langSelect.addEventListener('change', (e) => {
        setLanguage(e.target.value);
    });
}

function handleNavigation(target) {
    // Update Active Link
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`[data-target="${target}"]`)?.classList.add('active');

    // Simple Router Logic
    const content = document.getElementById('main-content');
    content.innerHTML = `<div style="padding:2rem;"><h2>Loading ${t(target)}...</h2></div>`;

    // Dynamic import based on route
    if (target === 'dashboard') {
        import('./dashboard.js').then(m => m.renderDashboard());
    } else {
        // Assume Entity Manager
        import('./entity-manager.js').then(m => m.renderEntity(target));
    }
}

// Re-render on language change
document.addEventListener('languageChanged', () => {
    renderSidebar();
    renderNavbar();
    // Re-highlight active link
    const hash = window.location.hash.replace('#', '') || 'dashboard';
    document.querySelector(`[data-target="${hash}"]`)?.classList.add('active');
});
