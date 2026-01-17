
import { t } from '../i18n.js';

export class DataTable {
    constructor(containerId, options) {
        this.container = document.getElementById(containerId);
        this.data = options.data || [];
        this.columns = options.columns || [];
        this.actions = options.actions || {}; // { view, edit, delete }
        this.entityName = options.entityName || 'Items';

        this.state = {
            currentPage: 1,
            rowsPerPage: 10,
            sortCol: null,
            sortAsc: true,
            filterText: ''
        };

        this.render();
    }

    get filteredData() {
        let d = [...this.data];

        // Filter
        if (this.state.filterText) {
            const lower = this.state.filterText.toLowerCase();
            d = d.filter(item =>
                Object.values(item).some(val =>
                    String(val).toLowerCase().includes(lower)
                )
            );
        }

        // Sort
        if (this.state.sortCol) {
            d.sort((a, b) => {
                const valA = a[this.state.sortCol];
                const valB = b[this.state.sortCol];
                if (valA < valB) return this.state.sortAsc ? -1 : 1;
                if (valA > valB) return this.state.sortAsc ? 1 : -1;
                return 0;
            });
        }

        return d;
    }

    get pagedData() {
        const d = this.filteredData;
        const start = (this.state.currentPage - 1) * this.state.rowsPerPage;
        return d.slice(start, start + this.state.rowsPerPage);
    }

    render() {
        this.container.innerHTML = `
            <div class="datatable-controls" style="display:flex; justify-content:space-between; margin-bottom:1rem; flex-wrap:wrap; gap:1rem;">
                <div style="display:flex; gap:0.5rem;">
                    <input type="text" id="dt-search" placeholder="Search..." class="form-input" style="width:200px;" value="${this.state.filterText}">
                    <select id="dt-rows" class="form-input" style="width:80px;">
                        <option value="5" ${this.state.rowsPerPage === 5 ? 'selected' : ''}>5</option>
                        <option value="10" ${this.state.rowsPerPage === 10 ? 'selected' : ''}>10</option>
                        <option value="20" ${this.state.rowsPerPage === 20 ? 'selected' : ''}>20</option>
                    </select>
                </div>
                <div style="display:flex; gap:0.5rem;">
                    <button id="btn-export-csv" class="btn-primary" style="background:#2ecc71;"><i class="fa-solid fa-file-csv"></i> CSV</button>
                    <button id="btn-export-pdf" class="btn-primary" style="background:#e74c3c;"><i class="fa-solid fa-file-pdf"></i> PDF</button>
                    ${this.actions.create ? `<button id="btn-create" class="btn-primary"><i class="fa-solid fa-plus"></i> Add New</button>` : ''}
                </div>
            </div>
            <div style="overflow-x:auto; background:var(--bg-card); border-radius:var(--radius); box-shadow:var(--shadow-sm);">
                <table style="width:100%; border-collapse:collapse; min-width:600px;">
                    <thead>
                        <tr style="background:var(--bg-body); text-align:left;">
                            ${this.columns.map(col => `
                                <th class="dt-head" data-col="${col.key}" style="padding:1rem; cursor:pointer; font-weight:600; color:var(--text-muted); border-bottom:1px solid var(--border);">
                                    ${t(col.label)} <i class="fa-solid fa-sort${this.state.sortCol === col.key ? (this.state.sortAsc ? '-up' : '-down') : ''}" style="font-size:0.8rem;"></i>
                                </th>
                            `).join('')}
                            <th style="padding:1rem; border-bottom:1px solid var(--border);">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.pagedData.map(row => `
                            <tr style="border-bottom:1px solid var(--border); transition:background 0.2s;">
                                ${this.columns.map(col => `<td style="padding:1rem;">${row[col.key]}</td>`).join('')}
                                <td style="padding:1rem;">
                                    <div style="display:flex; gap:0.5rem;">
                                        ${this.actions.view ? `<button class="action-btn btn-view" data-id="${row.id}" style="border:none; background:none; color:var(--primary); cursor:pointer;"><i class="fa-solid fa-eye"></i></button>` : ''}
                                        ${this.actions.edit ? `<button class="action-btn btn-edit" data-id="${row.id}" style="border:none; background:none; color:var(--warning); cursor:pointer;"><i class="fa-solid fa-pen"></i></button>` : ''}
                                        ${this.actions.delete ? `<button class="action-btn btn-delete" data-id="${row.id}" style="border:none; background:none; color:var(--danger); cursor:pointer;"><i class="fa-solid fa-trash"></i></button>` : ''}
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div class="dt-pagination" style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:1rem;">
                 <button id="btn-prev" class="btn-primary" style="width:auto; padding:0.5rem 1rem;" ${this.state.currentPage === 1 ? 'disabled' : ''}>Prev</button>
                 <span style="display:flex; align-items:center;">Page ${this.state.currentPage}</span>
                 <button id="btn-next" class="btn-primary" style="width:auto; padding:0.5rem 1rem;" ${this.pagedData.length < this.state.rowsPerPage ? 'disabled' : ''}>Next</button>
            </div>
        `;

        this.bindEvents();
    }

    bindEvents() {
        document.getElementById('dt-search').addEventListener('input', (e) => {
            this.state.filterText = e.target.value;
            this.state.currentPage = 1;
            this.render();
        });

        document.getElementById('dt-rows').addEventListener('change', (e) => {
            this.state.rowsPerPage = parseInt(e.target.value);
            this.state.currentPage = 1;
            this.render();
        });

        document.querySelectorAll('.dt-head').forEach(th => {
            th.addEventListener('click', () => {
                const col = th.dataset.col;
                if (this.state.sortCol === col) {
                    this.state.sortAsc = !this.state.sortAsc;
                } else {
                    this.state.sortCol = col;
                    this.state.sortAsc = true;
                }
                this.render();
            });
        });

        document.getElementById('btn-prev').addEventListener('click', () => {
            if (this.state.currentPage > 1) {
                this.state.currentPage--;
                this.render();
            }
        });

        document.getElementById('btn-next').addEventListener('click', () => {
            this.state.currentPage++;
            this.render();
        });

        // ACTIONS
        if (this.actions.create) {
            document.getElementById('btn-create').addEventListener('click', this.actions.create);
        }

        document.querySelectorAll('.btn-view').forEach(btn =>
            btn.addEventListener('click', () => this.actions.view(btn.dataset.id)));

        document.querySelectorAll('.btn-edit').forEach(btn =>
            btn.addEventListener('click', () => this.actions.edit(btn.dataset.id)));

        document.querySelectorAll('.btn-delete').forEach(btn =>
            btn.addEventListener('click', () => this.actions.delete(btn.dataset.id)));

        // EXPORT
        document.getElementById('btn-export-csv').addEventListener('click', () => this.exportCSV());
        document.getElementById('btn-export-pdf').addEventListener('click', () => this.exportPDF());
    }

    exportCSV() {
        const headers = this.columns.map(c => c.key).join(',');
        const rows = this.filteredData.map(row => this.columns.map(c => JSON.stringify(row[c.key])).join(','));
        const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${this.entityName}_export.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    exportPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.text(`${this.entityName} Report`, 14, 15);

        const tableColumn = this.columns.map(c => c.label);
        const tableRows = this.filteredData.map(row => this.columns.map(c => row[c.key]));

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 20,
        });

        doc.save(`${this.entityName}_export.pdf`);
    }
}
