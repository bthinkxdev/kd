// ==================== PROJECT DATA ====================
const projectsData = {
    1: {
        title: "Luxury Villa - Kochi",
        category: "Residential",
        description: "A stunning 4,500 sq.ft. luxury villa featuring contemporary architecture, premium finishes, and smart home integration. This project showcases our expertise in high-end residential construction with attention to every detail.",
        location: "Kochi, Kerala",
        area: "4,500 sq.ft.",
        completed: "March 2024",
        duration: "14 months",
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80"
        ]
    },
    2: {
        title: "Tech Park - Thiruvananthapuram",
        category: "Commercial",
        description: "A modern 25,000 sq.ft. office complex designed for a leading IT company. Features include energy-efficient systems, collaborative workspaces, and state-of-the-art infrastructure.",
        location: "Thiruvananthapuram, Kerala",
        area: "25,000 sq.ft.",
        completed: "January 2024",
        duration: "18 months",
        images: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80"
        ]
    },
    3: {
        title: "Green Residency - Kozhikode",
        category: "Residential",
        description: "A 48-unit luxury apartment complex with modern amenities including clubhouse, swimming pool, gym, and landscaped gardens. Built with eco-friendly materials and sustainable practices.",
        location: "Kozhikode, Kerala",
        area: "85,000 sq.ft.",
        completed: "November 2023",
        duration: "24 months",
        images: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80"
        ]
    },
    4: {
        title: "Logistics Hub - Ernakulam",
        category: "Industrial",
        description: "A 60,000 sq.ft. modern warehouse facility with advanced material handling systems, temperature-controlled zones, and efficient loading bays. Designed for optimal logistics operations.",
        location: "Ernakulam, Kerala",
        area: "60,000 sq.ft.",
        completed: "August 2023",
        duration: "12 months",
        images: [
            "https://images.unsplash.com/photo-1565611419881-f0c15fae7d34?w=1200&q=80",
            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80",
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
        ]
    },
    5: {
        title: "Metro Mall - Thrissur",
        category: "Commercial",
        description: "A 50,000 sq.ft. retail and entertainment complex featuring branded stores, food court, multiplex cinema, and ample parking. A landmark project combining shopping and entertainment.",
        location: "Thrissur, Kerala",
        area: "50,000 sq.ft.",
        completed: "June 2023",
        duration: "20 months",
        images: [
            "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&q=80",
            "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&q=80",
            "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1200&q=80"
        ]
    },
    6: {
        title: "Corporate Office - Kochi",
        category: "Interior",
        description: "Premium 8,000 sq.ft. office interior fitout with modern design aesthetics, ergonomic workstations, collaborative zones, and acoustic solutions. Completed within a tight timeline.",
        location: "Kochi, Kerala",
        area: "8,000 sq.ft.",
        completed: "February 2024",
        duration: "6 months",
        images: [
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80",
            "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80"
        ]
    }
};

// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Active section highlighting
    updateActiveSection();
});

// ==================== HAMBURGER MENU ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== SMOOTH SCROLLING ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== ACTIVE SECTION HIGHLIGHTING ====================
function updateActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ==================== ANIMATED COUNTERS ====================
const counters = document.querySelectorAll('.counter');
let counterAnimated = false;

function animateCounters() {
    if (counterAnimated) return;
    
    const trustBar = document.querySelector('.trust-bar');
    const trustBarPosition = trustBar.getBoundingClientRect().top;
    const screenPosition = window.innerHeight;
    
    if (trustBarPosition < screenPosition) {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
        
        counterAnimated = true;
    }
}

window.addEventListener('scroll', animateCounters);
window.addEventListener('load', animateCounters);

// ==================== PROJECT FILTERING ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filterValue === 'all' || category === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ==================== PROJECT MODAL ====================
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const viewProjectButtons = document.querySelectorAll('.view-project');

let currentModalImageIndex = 0;
let currentProjectImages = [];

viewProjectButtons.forEach(button => {
    button.addEventListener('click', () => {
        const projectId = button.getAttribute('data-project');
        const project = projectsData[projectId];
        
        if (project) {
            // Update modal content
            document.querySelector('.modal-category').textContent = project.category;
            document.querySelector('.modal-title').textContent = project.title;
            document.querySelector('.modal-description').textContent = project.description;
            
            // Update specs
            const specValues = document.querySelectorAll('.spec-value');
            specValues[0].textContent = project.location;
            specValues[1].textContent = project.area;
            specValues[2].textContent = project.completed;
            specValues[3].textContent = project.duration;
            
            // Setup images
            currentProjectImages = project.images;
            currentModalImageIndex = 0;
            updateModalImage();
            
            // Show modal
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

function updateModalImage() {
    const modalImage = document.querySelector('.modal-image');
    modalImage.src = currentProjectImages[currentModalImageIndex];
}

// Modal navigation
document.querySelector('.prev-modal').addEventListener('click', () => {
    currentModalImageIndex--;
    if (currentModalImageIndex < 0) {
        currentModalImageIndex = currentProjectImages.length - 1;
    }
    updateModalImage();
});

document.querySelector('.next-modal').addEventListener('click', () => {
    currentModalImageIndex++;
    if (currentModalImageIndex >= currentProjectImages.length) {
        currentModalImageIndex = 0;
    }
    updateModalImage();
});

// Close modal
modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Modal CTA click
document.querySelector('.modal-cta').addEventListener('click', () => {
    closeModal();
});

// ==================== TESTIMONIALS SLIDER ====================
const testimonialTrack = document.querySelector('.testimonial-track');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const sliderDots = document.querySelector('.slider-dots');

let currentTestimonial = 0;
const totalTestimonials = testimonialCards.length;

// Create dots
for (let i = 0; i < totalTestimonials; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(i));
    sliderDots.appendChild(dot);
}

const dots = document.querySelectorAll('.dot');

function updateTestimonialSlider() {
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
}

function nextTestimonial() {
    currentTestimonial++;
    if (currentTestimonial >= totalTestimonials) {
        currentTestimonial = 0;
    }
    updateTestimonialSlider();
}

function prevTestimonial() {
    currentTestimonial--;
    if (currentTestimonial < 0) {
        currentTestimonial = totalTestimonials - 1;
    }
    updateTestimonialSlider();
}

function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonialSlider();
}

prevBtn.addEventListener('click', prevTestimonial);
nextBtn.addEventListener('click', nextTestimonial);

// Auto-play testimonials
let testimonialInterval = setInterval(nextTestimonial, 5000);

// Pause on hover
document.querySelector('.testimonials-slider').addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
});

document.querySelector('.testimonials-slider').addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(nextTestimonial, 5000);
});

// Touch swipe support for testimonials
let testimonialTouchStart = 0;
let testimonialTouchEnd = 0;

testimonialTrack.addEventListener('touchstart', (e) => {
    testimonialTouchStart = e.changedTouches[0].screenX;
});

testimonialTrack.addEventListener('touchend', (e) => {
    testimonialTouchEnd = e.changedTouches[0].screenX;
    handleTestimonialSwipe();
});

function handleTestimonialSwipe() {
    if (testimonialTouchStart - testimonialTouchEnd > 50) {
        nextTestimonial();
    }
    if (testimonialTouchEnd - testimonialTouchStart > 50) {
        prevTestimonial();
    }
}

// ==================== FAQ ACCORDION ====================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        faqItems.forEach(faqItem => {
            faqItem.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// ==================== CONTACT FORM VALIDATION ====================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    document.querySelectorAll('.form-error').forEach(error => error.textContent = '');
    
    let isValid = true;
    
    // Validate name
    const name = document.getElementById('name');
    if (name.value.trim().length < 2) {
        document.getElementById('nameError').textContent = 'Please enter a valid name';
        isValid = false;
    }
    
    // Validate email
    const email = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Validate phone
    const phone = document.getElementById('phone');
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone.value.replace(/\s/g, ''))) {
        document.getElementById('phoneError').textContent = 'Please enter a valid 10-digit phone number';
        isValid = false;
    }
    
    // Validate service
    const service = document.getElementById('service');
    if (service.value === '') {
        document.getElementById('serviceError').textContent = 'Please select a service';
        isValid = false;
    }
    
    // Validate message
    const message = document.getElementById('message');
    if (message.value.trim().length < 10) {
        document.getElementById('messageError').textContent = 'Please enter a message (minimum 10 characters)';
        isValid = false;
    }
    
    // If form is valid, show success message
    if (isValid) {
        contactForm.style.display = 'none';
        formSuccess.classList.add('show');
        
        // Reset form after 5 seconds
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            formSuccess.classList.remove('show');
        }, 5000);
    }
});

// Real-time validation
document.getElementById('name').addEventListener('input', function() {
    if (this.value.trim().length >= 2) {
        document.getElementById('nameError').textContent = '';
    }
});

document.getElementById('email').addEventListener('input', function() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailPattern.test(this.value.trim())) {
        document.getElementById('emailError').textContent = '';
    }
});

document.getElementById('phone').addEventListener('input', function() {
    const phonePattern = /^[0-9]{10}$/;
    if (phonePattern.test(this.value.replace(/\s/g, ''))) {
        document.getElementById('phoneError').textContent = '';
    }
});

document.getElementById('service').addEventListener('change', function() {
    if (this.value !== '') {
        document.getElementById('serviceError').textContent = '';
    }
});

document.getElementById('message').addEventListener('input', function() {
    if (this.value.trim().length >= 10) {
        document.getElementById('messageError').textContent = '';
    }
});

// ==================== SCROLL ANIMATIONS ====================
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

// Observe elements for animation
document.querySelectorAll('.service-card, .project-card, .process-step, .why-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== LOADING ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== BACK TO TOP (Optional Enhancement) ====================
let backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.classList.add('back-to-top');
backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    left: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 998;
    font-size: 18px;
`;

document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
    } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== PRELOAD CRITICAL IMAGES ====================
const criticalImages = [
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80'
];

criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

// ==================== CONSOLE MESSAGE ====================
console.log('%c KD Construction Website ', 'background: #1a365d; color: #fff; padding: 10px 20px; font-size: 16px; font-weight: bold;');
console.log('%c Building Trust. Delivering Strength. ', 'color: #f97316; font-size: 14px; font-weight: bold;');
console.log('Website developed with HTML, CSS, and Vanilla JavaScript');

