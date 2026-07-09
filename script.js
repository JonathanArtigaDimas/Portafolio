// Inicializar Lucide Icons de forma robusta
function initLucide() {
    if (window.lucide) {
        lucide.createIcons();
    }
}

// Ejecutar en diferentes etapas para asegurar carga
initLucide();
document.addEventListener('DOMContentLoaded', initLucide);
window.addEventListener('load', initLucide);

// Re-intento tras un pequeño delay (por si hay renderizado tardío)
setTimeout(initLucide, 500);

// --- LÓGICA DE TEMA (CLARO/OSCURO) ---
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Cargar preferencia guardada o usar preferencia del sistema
const savedTheme = localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});


// --- LÓGICA DE MENÚ MÓVIL ---
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        const icon = mobileMenuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Cerrar menú al hacer click en un link
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            document.body.classList.remove('menu-open');
            const icon = mobileMenuToggle.querySelector('i');
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
}


// --- CURSOR PERSONALIZADO ---
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.custom-cursor-follower');

document.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursor.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
    follower.style.transform = `translate3d(${posX - 12}px, ${posY - 12}px, 0)`;
});

// Efecto Hover en el Cursor
const links = document.querySelectorAll('a, button, .bento-item, .project-card');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        follower.style.transform += ' scale(1.5)';
        follower.style.background = 'rgba(99, 102, 241, 0.1)';
        follower.style.borderColor = 'var(--accent-primary)';
    });

    link.addEventListener('mouseleave', () => {
        follower.style.transform = follower.style.transform.replace(' scale(1.5)', '');
        follower.style.background = 'transparent';
    });
});


// --- ANIMACIONES DE SCROLL (REVEAL) ---
const revealElements = document.querySelectorAll('.bento-item, .project-card, .timeline-item, .section-title');

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealOnScroll.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    revealOnScroll.observe(el);
});


// --- LÓGICA DEL FORMULARIO ---
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;

        btn.textContent = 'Procesando...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = '¡Enviado con éxito!';
            btn.style.background = '#10b981'; // Color éxito
            contactForm.reset();

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}





const formulario = document.getElementById('contact-form');

formulario.addEventListener('submit', async (e) => {
    e.preventDefault(); // Ahora sí lo usamos correctamente

    // Cambiamos la URL al endpoint de AJAX de FormSubmit
    const urlAJAX = "https://formsubmit.co/ajax/dimas.jonathan.artiga@gmail.com";
    const formData = new FormData(formulario);

    try {
        const response = await fetch(urlAJAX, {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            alert("¡Mensaje enviado con éxito!");
            formulario.reset(); // Limpia los campos del formulario
        } else {
            alert("Hubo un problema al procesar el envío.");
        }
    } catch (error) {
        console.error("Error de red:", error);
        alert("No se pudo conectar con el servidor de correos.");
    }
});
