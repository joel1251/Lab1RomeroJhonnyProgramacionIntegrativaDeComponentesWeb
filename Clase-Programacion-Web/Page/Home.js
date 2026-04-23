class MiHome extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });

    }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                .home {
                    max-width: 920px;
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
                    margin-bottom: 12px;
                }

                .acciones {
                    margin-top: 18px;
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                .btn {
                    text-decoration: none;
                    background: var(--color-text);
                    color: var(--color-light);
                    padding: 10px 14px;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 14px;
                }

                .btn.secundario {
                    background: var(--color-button-soft);
                    color: var(--color-text);
                    border: 1px solid var(--color-border-soft);
                }
            </style>

            <section class="home">
                <h2>Bienvenido a Home</h2>
                <p>Este laboratorio está desarrollado con Web Components nativos usando JavaScript, HTML y CSS puro.</p>
                <p>Usa el menú superior para navegar entre Galería, Contacto, Dirección y la página extra.</p>

                <div class="acciones">
                    <a class="btn" href="#/galery">Ver Galería</a>
                    <a class="btn secundario" href="#/contacto">Ir a Contacto</a>
                </div>
            </section>
        `;

    }
}
customElements.define("mi-home", MiHome);