class MiDirection extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                .direction {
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
                    line-height: 1.6;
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

            <section class="direction">
                <h2>Dirección</h2>
                <p>Ubicación de referencia del laboratorio donde se desarrolla esta aplicación.</p>

                <div class="grid">
                    <article class="item">
                        <div class="label">Dirección</div>
                        <div class="valor">Universidad de las Fuerzas Armadas ESPE, sede principal</div>
                    </article>

                    <article class="item">
                        <div class="label">Ciudad</div>
                        <div class="valor">Santo Domingo, Ecuador</div>
                    </article>

                    <article class="item">
                        <div class="label">Referencia</div>
                        <div class="valor">Luz de America km 24, via Quevedo</div>
                    </article>
                </div>
            </section>
        `;
    }
}
customElements.define("mi-direction", MiDirection);