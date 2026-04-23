class MiHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                header {
                    background: var(--color-dark);
                    color: var(--color-light);
                    padding: 15px 20px;
                    text-align: center;
                }

                h1 {
                    margin: 0 0 10px;
                }

                a {
                    color: var(--color-light);
                    margin: 0 10px;
                    text-decoration: none;
                    font-weight: bold;
                }

                nav a:hover {
                    text-decoration: underline;
                }

                @media (max-width: 600px) {
                    nav {
                        display: flex;
                        flex-wrap: wrap;
                        justify-content: center;
                        gap: 8px;
                    }

                    a {
                        margin: 0;
                    }
                }
            </style>

            <header>
                <h1>Aplicación de Galería</h1>
                <nav>
                    <a href="#/home">Inicio</a>
                    <a href="#/galery">Galería</a>
                    <a href="#/contacto">Contacto</a>
                    <a href="#/direction">Dirección</a>
                    <a href="#/acerca">Acerca de</a>
                </nav>
            </header>
        `;
    }
}

customElements.define("mi-header", MiHeader);