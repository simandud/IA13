// ===== AIESEC NGO Main Application JavaScript =====

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load causes and events
    loadCauses('all');
    loadEvents();

    // Initialize navigation
    initNavigation();

    // Initialize forms
    initRegistrationForm();
    initContactForm();

    // Initialize animations
    initAnimations();
    initScrollEffects();

    // Initialize filter tabs
    initFilterTabs();

    // Animate stats counter
    animateStats();
}

// ===== Navigation =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    // Scroll effect for navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth scroll for nav links
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    navLinks.classList.remove('active');

                    // Update active link
                    links.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });
}

// ===== Filter Tabs =====
function initFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));

            // Add active class to clicked tab
            this.classList.add('active');

            // Load causes by category
            const category = this.getAttribute('data-filter');
            loadCauses(category);
        });
    });
}

// ===== Load Causes =====
function loadCauses(category = 'all') {
    const causes = db.getCausesByCategory(category);
    const causesGrid = document.getElementById('causesGrid');

    if (!causesGrid) return;

    causesGrid.innerHTML = '';

    causes.forEach(cause => {
        const causeCard = createCauseCard(cause);
        causesGrid.appendChild(causeCard);
    });

    // Animate cards
    animateElements('.cause-card');
}

// ===== Create Cause Card =====
function createCauseCard(cause) {
    const card = document.createElement('div');
    card.className = 'cause-card';

    card.innerHTML = `
        <img src="${cause.image}" alt="${cause.title}" class="cause-image">
        <div class="cause-content">
            <span class="cause-category">${getCategoryLabel(cause.category)}</span>
            <h3 class="cause-title">${cause.title}</h3>
            <p class="cause-description">${cause.description}</p>
            <div class="cause-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${cause.progress}%"></div>
                </div>
                <div class="progress-text">
                    <span>${cause.participants} voluntarios</span>
                    <span>${cause.progress}%</span>
                </div>
            </div>
            <p style="color: var(--medium-gray); margin-top: 1rem; font-size: 0.9rem;">
                📍 ${cause.location}
            </p>
            <button class="cause-cta" onclick="joinCause('${cause.id}', '${cause.title}')">
                Unirse a la Causa
            </button>
        </div>
    `;

    return card;
}

// ===== Load Events =====
function loadEvents() {
    const events = db.getEvents();
    const eventsGrid = document.getElementById('eventsGrid');

    if (!eventsGrid) return;

    eventsGrid.innerHTML = '';

    events.forEach(event => {
        const eventCard = createEventCard(event);
        eventsGrid.appendChild(eventCard);
    });

    // Animate cards
    animateElements('.event-card');
}

// ===== Create Event Card =====
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';

    const date = new Date(event.date);
    const day = date.getDate();
    const month = date.toLocaleString('es', { month: 'short' }).toUpperCase();

    const spotsLeft = event.spots - event.registered;
    const percentage = Math.round((event.registered / event.spots) * 100);

    card.innerHTML = `
        <div class="event-image-container">
            <div class="event-date-badge">
                <div class="event-day">${day}</div>
                <div class="event-month">${month}</div>
            </div>
            <img src="${event.image}" alt="${event.title}" class="event-image">
        </div>
        <div class="event-content">
            <h3 class="event-title">${event.title}</h3>
            <div class="event-details">
                <div class="event-detail">
                    📅 ${formatDate(event.date)}
                </div>
                <div class="event-detail">
                    🕐 ${event.time}
                </div>
                <div class="event-detail">
                    📍 ${event.location}
                </div>
                <div class="event-detail">
                    ${event.virtual ? '💻 Virtual' : '🏢 Presencial'}
                </div>
            </div>
            <p class="event-description">${event.description}</p>
            <div style="margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: var(--medium-gray); margin-bottom: 0.5rem;">
                    <span>${event.registered}/${event.spots} registrados</span>
                    <span>${spotsLeft} cupos disponibles</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
            <button class="event-cta" onclick="registerForEvent('${event.id}', '${event.title}')">
                Registrarse al Evento
            </button>
        </div>
    `;

    return card;
}

// ===== Join Cause =====
function joinCause(causeId, causeTitle) {
    const user = db.getCurrentUser();

    if (!user) {
        alert('Por favor, registrate primero para unirte a una causa');
        window.location.href = '#register';
        return;
    }

    const result = db.joinCause(causeId, user.id);

    if (result.success) {
        alert(`¡Te has unido exitosamente a "${causeTitle}"! Recibirás información sobre cómo participar pronto.`);
        loadCauses(document.querySelector('.filter-tab.active')?.getAttribute('data-filter') || 'all');
    } else {
        alert(result.message);
    }
}

// ===== Register for Event =====
function registerForEvent(eventId, eventTitle) {
    const user = db.getCurrentUser();

    if (!user) {
        alert('Por favor, regístrate primero para inscribirte a un evento');
        window.location.href = '#register';
        return;
    }

    const result = db.registerForEvent(eventId, user.id, {
        name: user.firstName + ' ' + user.lastName,
        email: user.email
    });

    if (result.success) {
        alert(`¡Te has registrado exitosamente para "${eventTitle}"! Recibirás más información por correo electrónico.`);
        loadEvents();
    } else {
        alert(result.message);
    }
}

// ===== Registration Form =====
function initRegistrationForm() {
    const form = document.getElementById('registerForm');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            country: document.getElementById('country').value,
            interests: Array.from(document.getElementById('interests').selectedOptions).map(opt => opt.value),
            password: document.getElementById('password').value,
            confirmPassword: document.getElementById('confirmPassword').value,
            newsletter: document.getElementById('newsletter').checked,
            terms: document.getElementById('terms').checked
        };

        // Validation
        if (formData.password !== formData.confirmPassword) {
            alert('Las contraseñas no coinciden');
            return;
        }

        if (!formData.terms) {
            alert('Debes aceptar los términos y condiciones');
            return;
        }

        if (formData.interests.length === 0) {
            alert('Por favor selecciona al menos un área de interés');
            return;
        }

        // Register volunteer
        const result = db.registerVolunteer(formData);

        if (result.success) {
            alert('¡Registro exitoso! Bienvenido a AIESEC');
            form.reset();

            // Show success message
            showSuccessMessage('¡Gracias por unirte! Revisa tu email para más información.');

            // Redirect after delay
            setTimeout(() => {
                window.location.href = '#causes';
            }, 2000);
        } else {
            alert(result.message);
        }
    });
}

// ===== Contact Form =====
function initContactForm() {
    const form = document.getElementById('contactForm');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Save contact message
        const result = db.saveContact(formData);

        if (result.success) {
            alert('¡Mensaje enviado exitosamente! Te contactaremos pronto.');
            form.reset();
        } else {
            alert('Hubo un error al enviar tu mensaje. Por favor intenta de nuevo.');
        }
    });
}

// ===== Animations =====
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe section headers
    document.querySelectorAll('.section-header').forEach(header => {
        header.style.opacity = '0';
        header.style.transform = 'translateY(30px)';
        header.style.transition = 'all 0.6s ease';
        observer.observe(header);
    });
}

function animateElements(selector) {
    const elements = document.querySelectorAll(selector);

    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';

        setTimeout(() => {
            element.style.transition = 'all 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// ===== Stats Counter Animation =====
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.getAttribute('data-animated') !== 'true') {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, 0, target, 2000);
                entry.target.setAttribute('data-animated', 'true');
            }
        });
    }, observerOptions);

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element, start, end, duration) {
    const increment = (end - start) / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;

        if (current >= end) {
            element.textContent = end.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// ===== Scroll Effects =====
function initScrollEffects() {
    // Parallax effect for hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');

        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Active section highlighting in nav
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===== Utility Functions =====
function getCategoryLabel(category) {
    const labels = {
        'educacion': 'Educación',
        'medio-ambiente': 'Medio Ambiente',
        'salud': 'Salud',
        'comunidad': 'Comunidad',
        'derechos': 'Derechos Humanos',
        'tecnologia': 'Tecnología'
    };
    return labels[category] || category;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-notification';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-gold);
        color: var(--off-black);
        padding: 1.5rem 2rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.5s ease;
    `;

    document.body.appendChild(successDiv);

    setTimeout(() => {
        successDiv.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => successDiv.remove(), 500);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
