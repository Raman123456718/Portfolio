/* ==========================================
   MOBILE NAVIGATION MENU
   ========================================== */
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/* ==========================================
   SCROLL EFFECTS (STICKY HEADER & NAV ACTIVE)
   ========================================== */
const header = document.getElementById('main-header');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Sticky header shrink effect
    if (scrollPos > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Active link highlighting based on scroll position
    let currentSectionId = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150; // offset for nav height
        const sectionHeight = section.offsetHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute('id');
        }
    });

    if (currentSectionId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }
});

/* ==========================================
   PROJECT FILTERING LOGIC
   ========================================== */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Toggle active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (filterValue === 'all' || cardCategory === filterValue) {
                card.style.display = 'flex';
                // Add minor fade animation
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transition = 'opacity 0.4s ease';
                }, 50);
            } else {
                card.style.display = 'none';
            }
        });
    });
});

/* ==========================================
   CONTACT FORM SUBMISSION FEEDBACK
   ========================================== */
const contactForm = document.getElementById('contact-form');
const formResponse = document.getElementById('form-response');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable button while processing
        const submitBtn = document.getElementById('form-submit');
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin icon-right"></i>';

        // Simulate form sending (delay 1.5 seconds)
        setTimeout(() => {
            formResponse.classList.add('active');
            contactForm.reset();
            
            // Re-enable button (just in case they want to send another message later)
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane icon-right"></i>';

            // Hide success screen after 5 seconds to reset form view
            setTimeout(() => {
                formResponse.classList.remove('active');
            }, 5000);
        }, 1500);
    });
}

/* ==========================================
   PARTICLE BACKGROUND CANVAS EFFECT
   ========================================== */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
let numberOfParticles = window.innerWidth < 768 ? 20 : 45;

// Set canvas dimensions
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Particle Blueprint Class
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1; // 1 to 3 px
        this.speedX = Math.random() * 0.4 - 0.2; // slow drift
        this.speedY = Math.random() * 0.4 - 0.2;
        this.color = 'rgba(0, 242, 254, ' + (Math.random() * 0.3 + 0.1) + ')';
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off canvas edges
        if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Populate particle system
function initParticles() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}
initParticles();

// Render particle loops and connect lines if close
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();

        // Check distance to connect lines
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(79, 172, 254, ' + (0.15 - distance / 120 * 0.15) + ')';
                ctx.lineWidth = 0.5;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
                ctx.closePath();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}
animateParticles();

/* ==========================================
   CERTIFICATE MODAL VIEWER
   ========================================== */
const certCards = document.querySelectorAll('.cert-card');
const certModal = document.getElementById('cert-modal');
const certViewer = document.getElementById('cert-viewer');
const closeModal = document.querySelector('.close-modal');

if (certCards && certModal && certViewer && closeModal) {
    certCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const fileUrl = card.getAttribute('href');
            certViewer.src = fileUrl;
            certModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    closeModal.addEventListener('click', () => {
        certModal.classList.remove('active');
        certViewer.src = '';
        document.body.style.overflow = 'auto'; // Re-enable background scrolling
    });

    // Close modal when clicking outside the content area
    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
            certModal.classList.remove('active');
            certViewer.src = '';
            document.body.style.overflow = 'auto';
        }
    });
}
