// Embroidery with Mounika - Main JavaScript

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeLightbox();
    initializeForms();
    initializeCarousels();
    initializeServiceCards();
    initializeWhatsApp();
    initializeScrollAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Lightbox functionality for gallery
function initializeLightbox() {
    const galleryImages = document.querySelectorAll('.gallery-item img');
    
    if (galleryImages.length > 0) {
        galleryImages.forEach((img, index) => {
            img.addEventListener('click', function() {
                openLightbox(index);
            });
        });
    }
}

function openLightbox(currentIndex) {
    const images = document.querySelectorAll('.gallery-item img');
    const lightbox = createLightboxElement();
    document.body.appendChild(lightbox);
    
    showLightboxImage(currentIndex, images);
    
    // Close on click outside or ESC key
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox(lightbox);
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox(lightbox);
        }
    });
}

function createLightboxElement() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50';
    lightbox.innerHTML = `
        <div class="lightbox-content max-w-6xl max-h-full p-4 relative">
            <button class="lightbox-close absolute top-4 right-4 text-white text-4xl z-10 hover:text-gray-300">&times;</button>
            <button class="lightbox-prev absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-4xl z-10 hover:text-gray-300">&#8249;</button>
            <button class="lightbox-next absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-4xl z-10 hover:text-gray-300">&#8250;</button>
            <img class="lightbox-image max-w-full max-h-full object-contain" src="" alt="">
            <div class="lightbox-caption text-white text-center mt-4 text-lg"></div>
        </div>
    `;
    
    // Add event listeners for navigation
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    closeBtn.addEventListener('click', () => closeLightbox(lightbox));
    
    return lightbox;
}

function showLightboxImage(index, images) {
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox-image');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    lightboxImg.src = images[index].src;
    lightboxImg.alt = images[index].alt;
    lightboxCaption.textContent = images[index].alt;
    
    // Update navigation
    prevBtn.onclick = () => {
        const newIndex = index > 0 ? index - 1 : images.length - 1;
        showLightboxImage(newIndex, images);
    };
    
    nextBtn.onclick = () => {
        const newIndex = index < images.length - 1 ? index + 1 : 0;
        showLightboxImage(newIndex, images);
    };
}

function closeLightbox(lightbox) {
    lightbox.remove();
}

// Form functionality
function initializeForms() {
    const orderForm = document.getElementById('orderForm');
    const contactForm = document.getElementById('contactForm');
    
    if (orderForm) {
        initializeMultiStepForm(orderForm);
    }
    
    if (contactForm) {
        initializeContactForm(contactForm);
    }
}

function initializeMultiStepForm(form) {
    const steps = form.querySelectorAll('.form-step');
    const nextBtns = form.querySelectorAll('.next-btn');
    const prevBtns = form.querySelectorAll('.prev-btn');
    const progressBar = form.querySelector('.progress-bar');
    let currentStep = 0;
    
    function showStep(stepIndex) {
        steps.forEach((step, index) => {
            step.classList.toggle('active', index === stepIndex);
        });
        
        if (progressBar) {
            const progress = ((stepIndex + 1) / steps.length) * 100;
            progressBar.style.width = progress + '%';
        }
    }
    
    nextBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (validateStep(currentStep)) {
                currentStep++;
                if (currentStep < steps.length) {
                    showStep(currentStep);
                }
            }
        });
    });
    
    prevBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            currentStep--;
            if (currentStep >= 0) {
                showStep(currentStep);
            }
        });
    });
    
    showStep(0);
}

function validateStep(stepIndex) {
    const step = document.querySelector(`[data-step="${stepIndex}"]`);
    const requiredFields = step.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });
    
    return isValid;
}

function initializeContactForm(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const message = formData.get('message');
        
        // Create WhatsApp message
        const whatsappMessage = `Hello, I'm ${name}. ${message} Please contact me at ${phone}.`;
        const whatsappUrl = `https://wa.me/916302184558?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
    });
}

// Carousel functionality
function initializeCarousels() {
    const heroCarousel = document.querySelector('.hero-carousel');
    const featuredWork = document.querySelector('.featured-work');
    
    if (heroCarousel) {
        new Splide(heroCarousel, {
            type: 'fade',
            autoplay: true,
            interval: 4000,
            arrows: false,
            pagination: true
        }).mount();
    }
    
    if (featuredWork) {
        new Splide(featuredWork, {
            perPage: 3,
            perMove: 1,
            gap: '1rem',
            autoplay: true,
            interval: 3000,
            breakpoints: {
                768: { perPage: 1 },
                1024: { perPage: 2 }
            }
        }).mount();
    }
}

// Service cards functionality
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceName = this.querySelector('h3').textContent;
            const servicePrice = this.querySelector('.price').textContent;
            
            // Create service selection modal or navigate to contact
            showServiceQuote(serviceName, servicePrice);
        });
    });
}

function showServiceQuote(serviceName, servicePrice) {
    const modal = document.createElement('div');
    modal.className = 'service-modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white p-8 rounded-lg max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-800 mb-4">Get Quote for ${serviceName}</h3>
            <p class="text-gray-600 mb-4">Starting price: ${servicePrice}</p>
            <div class="flex gap-4">
                <button class="bg-gray-300 px-6 py-2 rounded hover:bg-gray-400" onclick="this.closest('.service-modal').remove()">Cancel</button>
                <button class="bg-red-800 text-white px-6 py-2 rounded hover:bg-red-900" onclick="window.location.href='contact.html'">Contact Us</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// WhatsApp integration
function initializeWhatsApp() {
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn');
    
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const message = this.dataset.message || 'Hello, I would like to inquire about your embroidery services.';
            const whatsappUrl = `https://wa.me/916302184558?text=${encodeURIComponent(message)}`;
            
            window.open(whatsappUrl, '_blank');
        });
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section, .service-card, .gallery-item').forEach(el => {
        observer.observe(el);
    });
}

// Gallery filter functionality
function initializeGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.classList.add('animate-fade-in');
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification fixed top-4 right-4 p-4 rounded-lg text-white z-50 ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        'bg-blue-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize gallery filter when gallery page loads
if (document.querySelector('.gallery-page')) {
    document.addEventListener('DOMContentLoaded', function() {
        initializeGalleryFilter();
    });
}