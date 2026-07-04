document.addEventListener('DOMContentLoaded', () => {
    // 1. Carga perezosa (Lazy Loading) de archivos CSS modulares por sección
    initLazyCSS();

    // 2. Manejo del Menú Mobile
    initMobileMenu();

    // 3. Inicialización diferida del mapa pesado en Caracas (Bajo Demanda)
    initDeferredMap();

    // 4. Control de opacidad/tamaño de la Navbar en Scroll
    initNavbarScroll();
});

/**
 * 1. SISTEMA DE LAZY LOADING PARA CSS MODULAR
 * Filtra las secciones con el atributo 'data-css' y carga sus estilos
 * solo cuando el usuario hace scroll hacia ellas.
 */
function initLazyCSS() {
    const sectionsWithLazyCss = document.querySelectorAll('[data-css]');
    if (sectionsWithLazyCss.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: "0px 0px 250px 0px", // Descarga el CSS 250px antes de que la sección entre en pantalla
        threshold: 0
    };

    const cssObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cssUrl = entry.target.getAttribute('data-css');
                if (cssUrl) {
                    inyectarArchivoCSS(cssUrl);
                }
                observer.unobserve(entry.target); // Evita volver a procesar la sección
            }
        });
    }, observerOptions);

    sectionsWithLazyCss.forEach(section => cssObserver.observe(section));
}

function inyectarArchivoCSS(url) {
    // Evita duplicar etiquetas link idénticas en el head
    if (document.querySelector(`link[href="${url}"]`)) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    document.head.appendChild(link);
}

/**
 * 2. CONTROL DEL MENÚ MÓVIL
 */
function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    if (!menuToggle) return;

    menuToggle.addEventListener("click", () => {
        console.log("Menú móvil activado");
        // Nota: Aquí puedes añadir un toggle de clase si tienes un contenedor de menú:
        // const mobileMenu = document.getElementById("mobile-menu-container");
        // if (mobileMenu) mobileMenu.classList.toggle("is-active");
    });
}

/**
 * 3. CONFIGURACIÓN DEL INTERSECTION OBSERVER PARA EL MAPA
 * Retrasa la descarga de los scripts pesados de Leaflet hasta llegar a la sección de ubicación.
 */
function initDeferredMap() {
    // Buscamos preferiblemente el contenedor del mapa o la sección de ubicación entera
    const mapContainer = document.getElementById('real-map') || document.querySelector('.ubicacion');
    if (!mapContainer) return;

    const observerOptions = {
        root: null,
        rootMargin: "150px", // Comienza la descarga 150px antes de llegar a la sección
        threshold: 0
    };

    const mapObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                cargarRecursosLeaflet();
                observer.unobserve(entry.target); // Desactiva ejecuciones duplicadas
            }
        });
    }, observerOptions);

    mapObserver.observe(mapContainer);
}

function cargarRecursosLeaflet() {
    // Inyectar Estilos CSS de Leaflet asíncronamente
    const leafletCSS = document.createElement("link");
    leafletCSS.rel = "stylesheet";
    leafletCSS.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    leafletCSS.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    leafletCSS.crossOrigin = "";
    document.head.appendChild(leafletCSS);

    // Inyectar Script JS de Leaflet asíncronamente
    const leafletJS = document.createElement("script");
    leafletJS.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    leafletJS.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    leafletJS.crossOrigin = "";
    
    // Renderizar mapa real solo cuando el archivo JS de la librería se haya descargado por completo
    leafletJS.onload = () => {
        initRealMap();
    };

    document.body.appendChild(leafletJS);
}

function initRealMap() {
    const mapContainer = document.getElementById('real-map');
    if (!mapContainer || typeof L === 'undefined') return;

    // Coordenadas reales de Caracas
    const lat = 10.4910; 
    const lng = -66.9020;

    // Inicializamos con el zoom de rueda desactivado
    const map = L.map('real-map', {
        scrollWheelZoom: false
    }).setView([lat, lng], 15);

    // Al hacer clic en el mapa, activamos el zoom con la rueda
    map.on('click', () => {
        map.scrollWheelZoom.enable();
    });

    // Opcional: Al salir del mapa con el cursor, desactivamos el zoom para no entorpecer el scroll global
    map.on('mouseout', () => {
        map.scrollWheelZoom.disable();
    });

    // Carga asíncrona de capas de mapa (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Marcador con Popup personalizado de tu negocio
    L.marker([lat, lng])
        .addTo(map)
        .bindPopup('<b>Centro Profesional Caracas</b><br>Atención Médica y Legal.')
        .openPopup();
}

/**
 * 4. CONTROL DEL NAVBAR EN SCROLL
 */
function initNavbarScroll() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('shrink');
        } else {
            nav.classList.remove('shrink');
        }
    }, { passive: true }); // passive: true le dice al navegador que no cancelaremos el scroll, optimizando los FPS de la animación.
}