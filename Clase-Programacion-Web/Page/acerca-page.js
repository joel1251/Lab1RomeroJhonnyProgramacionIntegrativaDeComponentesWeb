class MiAcerca extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                .acerca {
                    max-width: 900px;
                    margin: 30px auto;
                    padding: 24px;
                    border-radius: var(--radius-lg);
                    background: var(--color-surface);
                    box-shadow: var(--shadow-soft);
                    border: 1px solid var(--color-border);
                }

                h2 {
                    margin-top: 0;
                    color: var(--color-text);
                }

                p {
                    color: var(--color-text-soft);
                    line-height: 1.6;
                }

                ul {
                    margin: 14px 0 0;
                    padding-left: 18px;
                    color: #222;
                }

                li {
                    margin: 8px 0;
                }
            </style>

            <section class="acerca">
                <h2>Acerca de</h2>
                <p>Esta página extra presenta un resumen del laboratorio y de las tecnologías utilizadas.</p>
                <ul>
                    <li>Web Components nativos con customElements.define(...)</li>
                    <li>Encapsulamiento de estilos con Shadow DOM</li>
                    <li>Navegación simple con window.location.hash y hashchange</li>
                    <li>Estructura modular, reutilizable y fácil de mantener</li>
                </ul>
            </section>
        `;
    }
}

customElements.define("mi-acerca", MiAcerca);
