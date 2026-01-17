
import { t } from './i18n.js';

export function renderDashboard() {
    const content = document.getElementById('main-content');

    // KPI Data (Mocked)
    const stats = [
        { label: 'Total Books', value: '12,450', icon: 'fa-book', color: 'var(--primary)' },
        { label: 'Active Members', value: '3,200', icon: 'fa-users', color: 'var(--success)' },
        { label: 'Loans This Month', value: '850', icon: 'fa-hand-holding', color: 'var(--warning)' },
        { label: 'Overdue', value: '45', icon: 'fa-exclamation-circle', color: 'var(--danger)' }
    ];

    const generateCards = () => stats.map(s => `
        <div class="stat-card" style="background:var(--bg-card); padding:1.5rem; border-radius:var(--radius); box-shadow:var(--shadow-sm); display:flex; align-items:center; gap:1rem;">
            <div style="background:${s.color}20; color:${s.color}; width:50px; height:50px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:1.5rem;">
                <i class="fa-solid ${s.icon}"></i>
            </div>
            <div>
                <h3 style="font-size:1.5rem; font-weight:700;">${s.value}</h3>
                <p style="color:var(--text-muted); font-size:0.9rem;">${s.label}</p>
            </div>
        </div>
    `).join('');

    content.innerHTML = `
        <div class="dashboard-container">
            <h2 style="margin-bottom:1.5rem;">${t('dashboard')}</h2>
            
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1.5rem; margin-bottom:2rem;">
                ${generateCards()}
            </div>

            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap:1.5rem;">
                <!-- Line Chart: Loans over time -->
                <div class="chart-card" style="background:var(--bg-card); padding:1.5rem; border-radius:var(--radius); box-shadow:var(--shadow-sm);">
                    <canvas id="loansChart"></canvas>
                </div>
                
                <!-- Bar Chart: Top Genres -->
                <div class="chart-card" style="background:var(--bg-card); padding:1.5rem; border-radius:var(--radius); box-shadow:var(--shadow-sm);">
                    <canvas id="genresChart"></canvas>
                </div>

                <!-- Pie Chart: Member Distribution -->
                <div class="chart-card" style="background:var(--bg-card); padding:1.5rem; border-radius:var(--radius); box-shadow:var(--shadow-sm);">
                    <canvas id="membersChart"></canvas>
                </div>

                <!-- Doughnut Chart: Book Status -->
                <div class="chart-card" style="background:var(--bg-card); padding:1.5rem; border-radius:var(--radius); box-shadow:var(--shadow-sm);">
                    <canvas id="statusChart"></canvas>
                </div>

                <!-- Radar Chart or Polar Area -->
                <div class="chart-card" style="background:var(--bg-card); padding:1.5rem; border-radius:var(--radius); box-shadow:var(--shadow-sm);">
                    <canvas id="activityChart"></canvas>
                </div>
            </div>
        </div>
    `;

    setTimeout(initCharts, 100);
}

function initCharts() {
    const commonOptions = { responsive: true, maintainAspectRatio: false };

    // 1. Line Chart
    new Chart(document.getElementById('loansChart'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Loans',
                data: [65, 59, 80, 81, 56, 120],
                borderColor: '#4361ee',
                tension: 0.4
            }]
        },
        options: { ...commonOptions, plugins: { title: { display: true, text: 'Loans Trend' } } }
    });

    // 2. Bar Chart
    new Chart(document.getElementById('genresChart'), {
        type: 'bar',
        data: {
            labels: ['Fiction', 'Science', 'History', 'Tech', 'Art'],
            datasets: [{
                label: 'Books Count',
                data: [300, 150, 100, 200, 80],
                backgroundColor: ['#4895ef', '#3f37c9', '#4361ee', '#3a0ca3', '#7209b7']
            }]
        },
        options: { ...commonOptions, plugins: { title: { display: true, text: 'Books by Genre' } } }
    });

    // 3. Pie Chart
    new Chart(document.getElementById('membersChart'), {
        type: 'pie',
        data: {
            labels: ['Students', 'Teachers', 'Public', 'Researchers'],
            datasets: [{
                data: [300, 50, 100, 40],
                backgroundColor: ['#f72585', '#7209b7', '#3a0ca3', '#4361ee']
            }]
        },
        options: { ...commonOptions, plugins: { title: { display: true, text: 'Member Types' } } }
    });

    // 4. Doughnut Chart
    new Chart(document.getElementById('statusChart'), {
        type: 'doughnut',
        data: {
            labels: ['Available', 'Borrowed', 'Lost', 'Repair'],
            datasets: [{
                data: [800, 150, 20, 30],
                backgroundColor: ['#2ec4b6', '#ffb703', '#e63946', '#fb8500']
            }]
        },
        options: { ...commonOptions, plugins: { title: { display: true, text: 'Book Status' } } }
    });

    // 5. Radar Chart
    new Chart(document.getElementById('activityChart'), {
        type: 'radar',
        data: {
            labels: ['Reading', 'Events', 'Online', 'Visits', 'Donations'],
            datasets: [{
                label: 'Activity',
                data: [65, 59, 90, 81, 56],
                fill: true,
                backgroundColor: 'rgba(67, 97, 238, 0.2)',
                borderColor: '#4361ee'
            }]
        },
        options: { ...commonOptions, plugins: { title: { display: true, text: 'Library Activity' } } }
    });
}
