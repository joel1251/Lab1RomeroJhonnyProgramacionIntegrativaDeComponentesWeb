const router = () => {
    const app = document.getElementById('app');
    const path = window.location.hash;

    switch (path) {
        case '#/home':
            app.innerHTML = '<mi-home></mi-home>';
            break;
        case '#/galery':
            app.innerHTML = '<galeria-imagenes></galeria-imagenes>';
            break;
        case '#/contacto':
            app.innerHTML = '<contacto-page></contacto-page>';
            break;
        case '#/direction':
            app.innerHTML = '<mi-direction></mi-direction>';
            break;
        case '#/acerca':
            app.innerHTML = '<mi-acerca></mi-acerca>';
            break;
        default:
            app.innerHTML = '<mi-home></mi-home>';
    }
}

window.addEventListener('hashchange', router);
window.addEventListener('load', router);



