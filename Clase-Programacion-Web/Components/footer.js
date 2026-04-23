class MiFooter extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
        <style>
            footer {
                background: var(--color-dark);
                color: var(--color-light);
                text-align: center;
                margin-top: 15px;
                padding: 10px;
                font-family: Arial, sans-serif;
            }
        </style>
        <footer>
            <p>Todos los derechos reservados - Espe 2026</p>
        </footer>
        `;
    }
}

customElements.define("mi-footer", MiFooter);