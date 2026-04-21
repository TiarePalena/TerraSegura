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
        const phoneInput = document.getElementById('telefono');
        const formattedPhone = getFormattedPhoneNumber();
        
        const formData = {
            nombre: document.getElementById('nombre').value,
            apellido: document.getElementById('apellido').value,
            correo: document.getElementById('correo').value,
            telefono: formattedPhone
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
        
        // Limpiar validación
        if (phoneInput) {
            phoneInput.classList.remove('phone-valid', 'phone-invalid');
        }
        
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
    
    // Inicializar validación de teléfono
    initPhoneValidation();
});

// ================================================
// Validación de Números Telefónicos con libphonenumber-js
// ================================================
function initPhoneValidation() {
    const phoneInput = document.getElementById('telefono');
    const phoneContainer = phoneInput?.parentElement;
    
    if (!phoneInput) return;
    
    // Crear elementos para feedback visual
    const feedbackElement = document.createElement('div');
    feedbackElement.className = 'phone-feedback';
    feedbackElement.style.marginTop = '5px';
    feedbackElement.style.fontSize = '12px';
    feedbackElement.style.minHeight = '16px';
    phoneContainer.appendChild(feedbackElement);
    
    // Agregar estilos dinámicos si no existen
    if (!document.querySelector('style[data-phone-validation]')) {
        const style = document.createElement('style');
        style.setAttribute('data-phone-validation', 'true');
        style.textContent = `
            .form-input.phone-valid {
                border-color: #4CAF50 !important;
                background-color: #f1f8f6;
            }
            
            .form-input.phone-invalid {
                border-color: #f44336 !important;
                background-color: #fef5f5;
            }
            
            .phone-feedback {
                display: block;
            }
            
            .phone-feedback.valid {
                color: #4CAF50;
            }
            
            .phone-feedback.invalid {
                color: #f44336;
            }
            
            .phone-feedback.info {
                color: #666;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Formateo y validación en tiempo real
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value;
        
        // Remover caracteres especiales excepto + y espacios
        value = value.replace(/[^\d+\s]/g, '');
        
        // Si empieza con 9 y tiene más de 9 dígitos (formato local chileno)
        if (value.startsWith('9') && value.length > 9) {
            value = '+56' + value;
        } else if (value.startsWith('2') && value.length > 8) {
            // Para números de teléfono fijo
            value = '+56' + value;
        } else if (!value.startsWith('+')) {
            // Si no tiene +, agregar +56 si parece ser chileno
            if (/^[2-9]/.test(value)) {
                value = '+56' + value;
            }
        }
        
        e.target.value = value;
        
        // Validar usando libphonenumber-js
        try {
            const { default: parsePhoneNumber } = window.libphonenumber;
            
            if (value && value.trim()) {
                const phoneNumber = parsePhoneNumber(value, 'CL');
                
                if (phoneNumber) {
                    if (phoneNumber.isValid()) {
                        phoneInput.classList.remove('phone-invalid');
                        phoneInput.classList.add('phone-valid');
                        feedbackElement.classList.remove('invalid', 'info');
                        feedbackElement.classList.add('valid');
                        feedbackElement.textContent = `✓ Teléfono válido: ${phoneNumber.formatInternational()}`;
                    } else {
                        phoneInput.classList.remove('phone-valid');
                        phoneInput.classList.add('phone-invalid');
                        feedbackElement.classList.remove('valid', 'info');
                        feedbackElement.classList.add('invalid');
                        feedbackElement.textContent = '✗ Número de teléfono inválido';
                    }
                } else {
                    phoneInput.classList.remove('phone-valid');
                    phoneInput.classList.add('phone-invalid');
                    feedbackElement.classList.remove('valid', 'info');
                    feedbackElement.classList.add('invalid');
                    feedbackElement.textContent = '✗ Formato no reconocido';
                }
            } else {
                phoneInput.classList.remove('phone-valid', 'phone-invalid');
                feedbackElement.textContent = '';
            }
        } catch (error) {
            console.log('Error al validar número:', error.message);
        }
    });
    
    // Agregar ayuda al hacer focus
    phoneInput.addEventListener('focus', () => {
        feedbackElement.classList.add('info');
        feedbackElement.textContent = 'Ej: +56 9 1234 5678 o 912345678';
    });
    
    // Limpiar mensaje al salir del campo
    phoneInput.addEventListener('blur', () => {
        if (!phoneInput.value) {
            feedbackElement.textContent = '';
            phoneInput.classList.remove('phone-valid', 'phone-invalid');
        }
    });
}

// Función auxiliar para obtener número formateado antes de enviar
function getFormattedPhoneNumber() {
    const phoneInput = document.getElementById('telefono');
    if (!phoneInput) return phoneInput.value;
    
    try {
        const { default: parsePhoneNumber } = window.libphonenumber;
        const phoneNumber = parsePhoneNumber(phoneInput.value, 'CL');
        return phoneNumber && phoneNumber.isValid() 
            ? phoneNumber.formatInternational() 
            : phoneInput.value;
    } catch (error) {
        return phoneInput.value;
    }
}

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
