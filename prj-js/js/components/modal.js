
export class Modal {
    constructor() {
        this.renderContainer();
    }

    renderContainer() {
        if (document.getElementById('app-modal')) return;

        document.body.insertAdjacentHTML('beforeend', `
            <div id="app-modal" class="hidden" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:1000; display:flex; align-items:center; justify-content:center;">
                <div class="modal-content" style="background:white; padding:2rem; border-radius:var(--radius); width:90%; max-width:500px; position:relative; box-shadow:var(--shadow-md);">
                    <button id="modal-close" style="position:absolute; top:1rem; right:1rem; border:none; background:none; font-size:1.5rem; cursor:pointer;">&times;</button>
                    <div id="modal-body"></div>
                </div>
            </div>
        `);

        document.getElementById('modal-close').addEventListener('click', () => this.hide());
    }

    show(contentHtml) {
        document.getElementById('modal-body').innerHTML = contentHtml;
        document.getElementById('app-modal').classList.remove('hidden');
    }

    hide() {
        document.getElementById('app-modal').classList.add('hidden');
    }
}

export const modal = new Modal();
