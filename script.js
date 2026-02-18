// ================================================
// TerraSegura - JavaScript Principal
// ================================================

// === Variables Globales ===
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dot');
let slideInterval;

// ================================================
// Navegación Móvil
// ================================================
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animación del botón hamburguesa
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Cerrar menú al hacer click en un link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle?.querySelectorAll('span');
        if (spans) {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// ================================================
// Header Sticky con Scroll
// ================================================
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ================================================
// Hero Slider
// ================================================
function showSlide(index) {
    // Asegurar que el índice esté dentro del rango
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }
    
    // Ocultar todas las slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Desactivar todos los dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Mostrar la slide actual
    if (slides[currentSlide]) {
        slides[currentSlide].classList.add('active');
    }
    
    // Activar el dot correspondiente
    if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
    }
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Auto-avance del slider
function startSlideShow() {
    slideInterval = setInterval(nextSlide, 5000); // Cambiar cada 5 segundos
}

function stopSlideShow() {
    clearInterval(slideInterval);
}

// Iniciar el slideshow
if (slides.length > 0) {
    showSlide(0);
    startSlideShow();
    
    // Pausar al hacer hover
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', stopSlideShow);
        heroSlider.addEventListener('mouseleave', startSlideShow);
    }
}

// Dots clickeables
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        stopSlideShow();
        startSlideShow(); // Reiniciar el timer
    });
});

// ================================================
// Smooth Scroll
// ================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Solo hacer smooth scroll si el href es un ID válido
        if (href !== '#' && href.startsWith('#')) {
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ================================================
// Navegación Activa según Scroll
// ================================================
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ================================================
// Formulario de Contacto
// ================================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener los valores del formulario
        const formData = {
            nombre: document.getElementById('nombre').value,
            apellido: document.getElementById('apellido').value,
            correo: document.getElementById('correo').value,
            telefono: document.getElementById('telefono').value
        };
        
        // Crear mensaje para WhatsApp
        const mensaje = `¡Hola! Me llamo ${formData.nombre} ${formData.apellido}. 
Correo: ${formData.correo}
Teléfono: ${formData.telefono}

Me gustaría recibir más información sobre los proyectos de TerraSegura.`;
        
        const mensajeCodificado = encodeURIComponent(mensaje);
        const whatsappURL = `https://wa.me/56940329987?text=${mensajeCodificado}`;
        
        // Abrir WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Limpiar formulario
        contactForm.reset();
        
        // Mensaje de confirmación (opcional)
        alert('¡Gracias! Serás redirigido a WhatsApp para continuar la conversación.');
    });
}

// ================================================
// Animaciones al hacer Scroll
// ================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elementos a animar
const animatedElements = document.querySelectorAll('.project-card, .differentiator-card, .offer-content');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ================================================
// Contadores o efectos adicionales
// ================================================

// Efecto parallax suave en el hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-image');
    
    parallaxElements.forEach(el => {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ================================================
// Inicialización
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('TerraSegura - Sitio web cargado correctamente');
    
    // Añadir clase al body cuando todo esté listo
    document.body.classList.add('loaded');
    
    // Actualizar navegación al cargar
    updateActiveNav();
});

// ================================================
// Manejo de errores de imágenes
// ================================================
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        // Si una imagen falla al cargar, usar un color de fondo
        this.style.backgroundColor = '#f1efeb';
        this.style.minHeight = '200px';
    });
});
