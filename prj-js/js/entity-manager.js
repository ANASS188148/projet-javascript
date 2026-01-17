
import { api } from './api.js';
import { DataTable } from './components/datatable.js';
import { modal } from './components/modal.js';
import { t } from './i18n.js';

const entityConfig = {
    books: {
        label: 'Books',
        api: 'books',
        columns: [
            { key: 'id', label: 'ID' },
            { key: 'title', label: 'Title' },
            { key: 'author', label: 'Author' },
            { key: 'status', label: 'Status' },
            { key: 'year', label: 'Year' }
        ],
        fields: [
            { key: 'title', label: 'Title', type: 'text' },
            { key: 'author', label: 'Author', type: 'text' },
            { key: 'isbn', label: 'ISBN', type: 'text' },
            { key: 'year', label: 'Year', type: 'number' },
            { key: 'status', label: 'Status', type: 'select', options: ['Available', 'Borrowed', 'Lost', 'Repair'] }
        ]
    },
    members: {
        label: 'Members',
        api: 'members',
        columns: [
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Name' },
            { key: 'type', label: 'Type' },
            { key: 'joinDate', label: 'Joined' }
        ],
        fields: [
            { key: 'name', label: 'Name', type: 'text' },
            { key: 'email', label: 'Email', type: 'email' },
            { key: 'type', label: 'Type', type: 'select', options: ['Student', 'Teacher', 'Public', 'Researcher'] },
            { key: 'joinDate', label: 'Join Date', type: 'date' }
        ]
    },
    loans: {
        label: 'Loans',
        api: 'loans',
        columns: [
            { key: 'id', label: 'ID' },
            { key: 'bookId', label: 'Book ID' },
            { key: 'memberId', label: 'Member ID' },
            { key: 'dueDate', label: 'Due Date' },
            { key: 'status', label: 'Status' }
        ],
        fields: [
            { key: 'bookId', label: 'Book ID', type: 'number' },
            { key: 'memberId', label: 'Member ID', type: 'number' },
            { key: 'issueDate', label: 'Issue Date', type: 'date' },
            { key: 'dueDate', label: 'Due Date', type: 'date' },
            { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Returned', 'Overdue'] }
        ]
    },
    authors: {
        label: 'Authors',
        api: 'authors',
        columns: [
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Name' },
            { key: 'nationality', label: 'Nationality' }
        ],
        fields: [
            { key: 'name', label: 'Name', type: 'text' },
            { key: 'nationality', label: 'Nationality', type: 'text' },
            { key: 'birthYear', label: 'Birth Year', type: 'number' }
        ]
    },
    users: {
        label: 'System Users',
        api: 'users',
        columns: [
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Name' },
            { key: 'role', label: 'Role' }
        ],
        fields: [
            { key: 'name', label: 'Name', type: 'text' },
            { key: 'email', label: 'Email', type: 'email' },
            { key: 'role', label: 'Role', type: 'select', options: ['Admin', 'Staff'] }
        ]
    }
};

export async function renderEntity(type) {
    const config = entityConfig[type];
    const content = document.getElementById('main-content');

    if (!config) {
        content.innerHTML = `<h2>Unknown Entity</h2>`;
        return;
    }

    content.innerHTML = `
        <div class="entity-header" style="margin-bottom:1.5rem; display:flex; justify-content:space-between; align-items:center;">
            <h2>${t(type)} Management</h2>
        </div>
        <div id="datatable-container"></div>
    `;

    const data = await api.getAll(config.api);

    new DataTable('datatable-container', {
        data: data,
        columns: config.columns,
        entityName: config.label,
        actions: {
            create: () => openForm(config, null),
            edit: (id) => {
                const item = data.find(i => i.id == id);
                openForm(config, item);
            },
            delete: (id) => confirmDelete(config, id),
            view: (id) => {
                const item = data.find(i => i.id == id);
                renderDetails(config, item);
            }
        }
    });
}

function openForm(config, item) {
    const isEdit = !!item;
    const formHtml = `
        <h3 style="margin-bottom:1.5rem;">${isEdit ? 'Edit' : 'New'} ${config.label}</h3>
        <form id="crud-form">
            ${config.fields.map(f => `
                <div class="form-group">
                    <label>${f.label}</label>
                    ${f.type === 'select'
            ? `<select name="${f.key}" class="form-input">
                            ${f.options.map(o => `<option value="${o}" ${item && item[f.key] === o ? 'selected' : ''}>${o}</option>`).join('')}
                           </select>`
            : `<input type="${f.type}" name="${f.key}" class="form-input" value="${item ? item[f.key] : ''}" required>`
        }
                </div>
            `).join('')}
            <button type="submit" class="btn-primary">Save</button>
        </form>
    `;

    modal.show(formHtml);

    document.getElementById('crud-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        if (isEdit) {
            await api.update(config.api, item.id, data);
        } else {
            await api.create(config.api, data);
        }

        modal.hide();
        renderEntity(config.api); // Refresh
    });
}

function confirmDelete(config, id) {
    modal.show(`
        <div style="text-align:center;">
            <h3>Are you sure?</h3>
            <p>Do you really want to delete this item?</p>
            <div style="margin-top:1.5rem; display:flex; gap:1rem; justify-content:center;">
                <button id="confirm-yes" class="btn-primary" style="background:var(--danger);">Yes, Delete</button>
                <button id="confirm-no" class="btn-primary" style="background:var(--text-muted);">Cancel</button>
            </div>
        </div>
    `);

    document.getElementById('confirm-yes').addEventListener('click', async () => {
        await api.delete(config.api, id);
        modal.hide();
        renderEntity(config.api);
    });

    document.getElementById('confirm-no').addEventListener('click', () => modal.hide());
}

function renderDetails(config, item) {
    const content = document.getElementById('main-content');

    // Detailed View with Export PDF
    content.innerHTML = `
        <div style="margin-bottom:1rem;">
             <button id="back-btn" class="btn-primary" style="width:auto; background:var(--text-muted);"><i class="fa-solid fa-arrow-left"></i> Back</button>
        </div>
        <div class="details-card" id="details-view" style="background:var(--bg-card); padding:2.5rem; border-radius:var(--radius); box-shadow:var(--shadow-md); max-width:800px; margin:0 auto;">
            <div style="display:flex; justify-content:space-between; align-items:start; margin-bottom:2rem; border-bottom:1px solid var(--border); padding-bottom:1rem;">
                <div>
                    <h1 style="color:var(--primary);">${config.label} Details</h1>
                    <p style="color:var(--text-muted);">ID: ${item.id}</p>
                </div>
                <button id="export-detail-pdf" class="btn-primary" style="width:auto; background:#e74c3c;"><i class="fa-solid fa-file-pdf"></i> Export PDF</button>
            </div>
            
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:2rem;">
                ${Object.entries(item).map(([k, v]) => `
                    <div style="margin-bottom:1rem;">
                        <span style="font-weight:600; color:var(--text-muted); text-transform:uppercase; font-size:0.8rem;">${k}</span>
                        <div style="font-size:1.1rem; margin-top:0.25rem;">${v}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    document.getElementById('back-btn').addEventListener('click', () => renderEntity(config.api));

    document.getElementById('export-detail-pdf').addEventListener('click', () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.setTextColor(67, 97, 238);
        doc.text(`${config.label} Details`, 20, 20);

        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);

        let y = 40;
        Object.entries(item).forEach(([k, v]) => {
            doc.setFont(undefined, 'bold');
            doc.text(`${k.toUpperCase()}:`, 20, y);
            doc.setFont(undefined, 'normal');
            doc.text(`${v}`, 60, y);
            y += 10;
        });

        doc.save(`${config.label}_${item.id}.pdf`);
    });
}
