document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicialización del mapa real pesado apuntando a Caracas
    initRealMap();

    // 2. Manejo de la sección de pestañas (Modalidad)
    initModalidadTabs();

    // 3. Control del Navbar en Scroll
    initNavbarScroll();
});

function initRealMap() {
    const mapContainer = document.getElementById('real-map');
    if (!mapContainer) return;

    // Coordenadas del centro de Caracas
    const map = L.map('real-map').setView([10.505, -66.915], 14);

    // Carga asíncrona de azulejos (Exige ancho de banda y renderizado en vivo)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Marcador de prueba
    L.marker([10.505, -66.915]).addTo(map)
        .bindPopup('<b>Centro Profesional Caracas</b><br>Ubicación de simulación.')
        .openPopup();
}

function initModalidadTabs() {
    const btnPresencial = document.getElementById('btn-presencial');
    const btnOnline = document.getElementById('btn-online');
    
    if (!btnPresencial || !btnOnline) return;

    btnPresencial.addEventListener('click', () => switchModalidad('presencial'));
    btnOnline.addEventListener('click', () => switchModalidad('online'));
}

function switchModalidad(mode) {
    const btnPresencial = document.getElementById('btn-presencial');
    const btnOnline = document.getElementById('btn-online');
    const title = document.getElementById('mod-title');
    const desc = document.getElementById('mod-desc');
    const image = document.getElementById('mod-image');
    const content = document.getElementById('modalidad-content');

    // Quitar estados activos
    btnPresencial.classList.remove('active');
    btnOnline.classList.remove('active');

    // Efecto de transición limpio nativo
    content.style.opacity = '0';

    setTimeout(() => {
        if (mode === 'presencial') {
            btnPresencial.classList.add('active');
            title.innerText = "Sesiones en Caracas";
            desc.innerText = "Contamos con consultorios privados diseñados para garantizar la comodidad, el silencio y la seguridad necesaria para procesos profundos.";
            image.src = "https://lh3.googleusercontent.com/aida-public/AB6AXuAoNH_3w3LzhQbova-epuCPtdXqH-FvPPIvBnglIk1C-SpP9WnIvvwnV_UHcHZLIxpzqs9JsEP8KXWiAbfB3yxl4Tu8jM4mBecQL1gczPhblDSis8q00Va4dJRGmYtBExH3A0kYhu6tk5pgs8s0rXhBSFn2jqrPryoYbH3gfA73RfNai1voqkMvgKnaLEeErwrKc2LkosMAkjOG31Z7u7MZlJm-brOt-07m1KaIcqu5DqJkT_ZvLcyUPFHdCzXk-9Ckk7ZxwrL8GNg";
        } else {
            btnOnline.classList.add('active');
            title.innerText = "Telemedicina y Asesoría Virtual";
            desc.innerText = "Atención experta desde la comodidad de tu hogar a través de plataformas seguras y cifradas, ideal para quienes tienen agendas apretadas o viven fuera de la capital.";
            image.src = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80";
        }
        content.style.opacity = '1';
    }, 200);
}

function initNavbarScroll() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('shrink');
        } else {
            nav.classList.remove('shrink');
        }
    });
}