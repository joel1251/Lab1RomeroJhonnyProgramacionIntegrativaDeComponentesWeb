class ContactoPage extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                .contacto {
                    max-width: 820px;
                    margin: 30px auto;
                    padding: 24px;
                    border-radius: var(--radius-lg);
                    background: var(--color-surface);
                    box-shadow: var(--shadow-soft);
                    border: 1px solid var(--color-border);
                }

                h2 {
                    margin: 0 0 8px;
                    color: var(--color-text);
                }

                p {
                    margin: 0 0 18px;
                    color: var(--color-muted);
                }

                .grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                    gap: 12px;
                }

                .item {
                    background: var(--color-surface-soft);
                    border: 1px solid var(--color-border-soft);
                    border-radius: var(--radius-md);
                    padding: 14px;
                }

                .label {
                    font-size: 13px;
                    color: #666;
                    margin-bottom: 5px;
                }

                .valor {
                    font-weight: 600;
                    color: var(--color-text);
                    word-break: break-word;
                }
            </style>

            <section class="contacto">
                <h2>Contacto</h2>
                <p>Información de contacto del laboratorio.</p>

                <div class="grid">
                    <article class="item">
                        <div class="label">Estudiante</div>
                        <div class="valor">Jhonny Joel Romero Lopez </div>
                    </article>

                    <article class="item">
                        <div class="label">Correo</div>
                        <div class="valor">jjromero5@espe.edu.ec</div>
                    </article>

                    <article class="item">
                        <div class="label">Teléfono</div>
                        <div class="valor">+593997173609</div>
                    </article>

                    <article class="item">
                        <div class="label">Materia</div>
                        <div class="valor">Programación Integrativa de Componentes Web</div>
                    </article>
                </div>
            </section>
        `;
    }
}

customElements.define("contacto-page", ContactoPage);
