// ========================================
// DOM ELEMENTS & GLOBAL VARIABLES
// ========================================

// DOM Elements
const customCursor = document.querySelector('.custom-cursor');
const cursorTrail = document.querySelector('.cursor-trail');
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const galleryItems = document.querySelectorAll('.gallery-item');
const videoItems = document.querySelectorAll('.video-item');
const categoryBtns = document.querySelectorAll('.category-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxVideo = document.querySelector('.lightbox-video');
const closeBtn = document.querySelector('.close-btn');
const bookingForm = document.getElementById('bookingForm');
const backToTop = document.querySelector('.back-to-top');
const preloader = document.querySelector('.preloader');

// Global variables
let isScrolling = false;
let lastScrollY = window.scrollY;
let lightboxActive = false;

// ========================================
// CUSTOM CURSOR FUNCTIONALITY
// ========================================

// Main cursor tracking
document.addEventListener('mousemove', (e) => {
    // Main cursor follows mouse precisely
    customCursor.style.left = e.clientX + 'px';
    customCursor.style.top = e.clientY + 'px';
    
    // Trail follows with delay for smooth effect
    setTimeout(() => {
        cursorTrail.style.left = e.clientX + 'px';
        cursorTrail.style.top = e.clientY + 'px';
    }, 80);
    
    // Add special effects on hover
    const hoveredElement = document.elementFromPoint(e.clientX, e.clientY);
    if (hoveredElement && hoveredElement.classList.contains('gold-text')) {
        customCursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
        customCursor.style.borderColor = '#f9d689';
        customCursor.style.boxShadow = '0 0 40px rgba(212, 175, 55, 0.9)';
        customCursor.style.background = 'rgba(212, 175, 55, 0.2)';
    } else if (hoveredElement && hoveredElement.classList.contains('btn')) {
        customCursor.style.transform = 'translate(-50%, -50%) scale(2)';
        customCursor.style.borderColor = '#d4af37';
        customCursor.style.boxShadow = '0 0 50px rgba(212, 175, 55, 0.8)';
    } else {
        // Reset to normal
        customCursor.style.transform = 'translate(-50%, -50%) scale(1)';
        customCursor.style.borderColor = '#d4af37';
        customCursor.style.boxShadow = '0 0 25px rgba(212, 175, 55, 0.7)';
        customCursor.style.background = 'rgba(212, 175, 55, 0.1)';
    }
});

// Hide cursor on mobile devices
if (window.innerWidth <= 768) {
    customCursor.style.display = 'none';
    cursorTrail.style.display = 'none';
}

// Cursor hover effects for interactive elements
document.querySelectorAll('a, button, .gallery-item, .service-card, .feature-card, .social-icon').forEach(element => {
    element.addEventListener('mouseenter', () => {
        customCursor.style.transform = 'translate(-50%, -50%) scale(1.6)';
        customCursor.style.borderColor = '#f9d689';
        customCursor.style.boxShadow = '0 0 40px rgba(212, 175, 55, 0.9)';
    });
    
    element.addEventListener('mouseleave', () => {
        customCursor.style.transform = 'translate(-50%, -50%) scale(1)';
        customCursor.style.borderColor = '#d4af37';
        customCursor.style.boxShadow = '0 0 25px rgba(212, 175, 55, 0.7)';
    });
});

// ========================================
// PRELOADER FUNCTIONALITY
// ========================================

// Hide preloader when page loads
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hide');
        document.body.style.overflow = 'auto';
        
        // Trigger initial animations
        setTimeout(() => {
            document.querySelector('.hero-title').classList.add('visible');
        }, 300);
    }, 2000); // Show preloader for 2 seconds
});

// Prevent scrolling during preloader
document.body.style.overflow = 'hidden';

// ========================================
// NAVBAR FUNCTIONALITY
// ========================================

// Navbar scroll effect with gold accent
window.addEventListener('scroll', () => {
    if (window.scrollY > 120) {
        navbar.classList.add('scrolled');
        // Add gold progress bar
        if (!document.querySelector('.nav-progress')) {
            const progressBar = document.createElement('div');
            progressBar.className = 'nav-progress';
            progressBar.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                height: 3px;
                background: linear-gradient(90deg, #d4af37, #f9d689);
                width: 0%;
                transition: width 0.3s ease;
                z-index: 1001;
            `;
            navbar.appendChild(progressBar);
        }
        // Update progress bar
        const scrollTop = window.scrollY;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        document.querySelector('.nav-progress').style.width = scrollPercent + '%';
    } else {
        navbar.classList.remove('scrolled');
        const progressBar = document.querySelector('.nav-progress');
        if (progressBar) progressBar.remove();
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Animate hamburger bars
    const bars = hamburger.querySelectorAll('.bar');
    if (hamburger.classList.contains('active')) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    }
});

// Close mobile menu when clicking links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        // Reset hamburger animation
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 100; // Account for navbar height
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// SECTION REVEAL ANIMATIONS
// ========================================

const revealSections = () => {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionHeight = section.offsetHeight;
        const triggerPoint = window.innerHeight * 0.8;
        
        // Check if section is in viewport
        if (sectionTop < triggerPoint && sectionTop + sectionHeight > 0) {
            section.classList.add('section-visible');
            
            // Add staggered animation to child elements
            const children = section.querySelectorAll('.service-card, .feature-card, .gallery-item');
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.style.transitionDelay = `${index * 0.1}s`;
                    child.classList.add('visible');
                }, 200);
            });
        }
    });
};

// Initial check and scroll listener
window.addEventListener('load', () => {
    setTimeout(revealSections, 1000);
});
window.addEventListener('scroll', revealSections);

// ========================================
// GALLERY FUNCTIONALITY WITH VIDEO SUPPORT
// ========================================

// Filter gallery by category
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const category = btn.getAttribute('data-category');
        
        galleryItems.forEach(item => {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'block';
                // Add animation
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8) translateZ(20px)';
                
                setTimeout(() => {
                    item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1) translateZ(40px)';
                }, 50);
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Lightbox functionality for both images and videos
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const isVideo = item.classList.contains('video-item');
        
        if (isVideo) {
            // Handle video items
            const videoSrc = item.querySelector('video source').src;
            const videoTitle = item.querySelector('.overlay-content h3').textContent;
            
            // Hide image, show video
            lightboxImg.style.display = 'none';
            lightboxVideo.style.display = 'block';
            lightboxVideo.src = videoSrc;
            lightboxVideo.load();
            
            document.querySelector('.lightbox-caption').textContent = videoTitle;
        } else {
            // Handle image items
            const imgSrc = item.querySelector('img').src;
            const imgAlt = item.querySelector('img').alt;
            
            // Hide video, show image
            lightboxVideo.style.display = 'none';
            lightboxImg.style.display = 'block';
            lightboxImg.src = imgSrc;
            lightboxImg.alt = imgAlt;
            
            document.querySelector('.lightbox-caption').textContent = imgAlt;
        }
        
        // Show lightbox
        lightbox.style.display = 'flex';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        lightboxActive = true;
        
        // Add gold glow effect
        lightbox.style.boxShadow = '0 0 60px rgba(212, 175, 55, 0.8)';
    });
});

// Close lightbox
closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxActive) {
        closeLightbox();
    }
});

function closeLightbox() {
    lightbox.style.display = 'none';
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
    lightboxActive = false;
    
    // Pause video when closing
    if (lightboxVideo) {
        lightboxVideo.pause();
        lightboxVideo.currentTime = 0;
    }
}

// Video play/pause in gallery grid
videoItems.forEach(item => {
    const video = item.querySelector('video');
    const playIcon = item.querySelector('.play-icon');
    
    item.addEventListener('mouseenter', () => {
        video.play();
        playIcon.style.opacity = '0';
        playIcon.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });
    
    item.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
        playIcon.style.opacity = '1';
        playIcon.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// ========================================
// BOOKING FORM WITH WHATSAPP INTEGRATION
// ========================================

// IMPORTANT: CHANGE THIS TO YOUR ACTUAL WHATSAPP NUMBER
// Format: Country code + number (without + or 0)
const WHATSAPP_NUMBER = '918220923659'; // Replace with your 10-digit number

// WhatsApp message template - YOU CAN MODIFY THIS TEMPLATE
const MESSAGE_TEMPLATE = `Hi Hajira,
I would like to book a mehendi service.
Name: {name}
Date: {date}
Location: {location}
Service: {service}
Message: {message}`;

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const location = document.getElementById('location').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value || 'No additional message';
    
    // Validate required fields
    if (!name || !phone || !date || !location || !service) {
        showError('Please fill in all required fields.');
        return;
    }
    
    // Validate phone number (10 digits, Indian format)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
        showError('Please enter a valid 10-digit Indian phone number.');
        return;
    }
    
    // Format date for display
    const formattedDate = new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    
    // Create WhatsApp message
    const whatsappMessage = MESSAGE_TEMPLATE
        .replace('{name}', name)
        .replace('{date}', formattedDate)
        .replace('{location}', location)
        .replace('{service}', service)
        .replace('{message}', message);
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${918220923659}?text=${encodedMessage}`;
    
    // Show loading state
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecting...';
    submitBtn.disabled = true;
    
    // Open WhatsApp in new tab
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        
        // Show success message
        showSuccess('Thank you! You will be redirected to WhatsApp to complete your booking.');
        
        // Reset form
        bookingForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1000);
});

// Form validation feedback
document.querySelectorAll('#bookingForm input, #bookingForm select, #bookingForm textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
        this.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.5)';
    });
    
    input.addEventListener('blur', function() {
        if (this.value === '') {
            this.parentElement.classList.remove('focused');
        }
        this.style.boxShadow = 'none';
    });
});

// Error and success message functions
function showError(message) {
    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-message error';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    errorDiv.style.cssText = `
        background: rgba(255, 0, 0, 0.2);
        border: 2px solid #ff4444;
        color: #ff6666;
        padding: 15px;
        border-radius: 12px;
        margin: 20px 0;
        text-align: center;
        font-weight: 500;
        animation: fadeIn 0.3s ease;
    `;
    
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) existingMessage.remove();
    
    // Add new message
    bookingForm.insertBefore(errorDiv, bookingForm.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

function showSuccess(message) {
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'form-message success';
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    successDiv.style.cssText = `
        background: rgba(46, 204, 113, 0.2);
        border: 2px solid #2ecc71;
        color: #2ecc71;
        padding: 15px;
        border-radius: 12px;
        margin: 20px 0;
        text-align: center;
        font-weight: 500;
        animation: fadeIn 0.3s ease;
    `;
    
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) existingMessage.remove();
    
    // Add new message
    bookingForm.insertBefore(successDiv, bookingForm.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Add CSS for form messages
const formMessageStyle = document.createElement('style');
formMessageStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .form-message i {
        margin-right: 10px;
    }
`;
document.head.appendChild(formMessageStyle);

// ========================================
// BACK TO TOP BUTTON
// ========================================

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Back to top functionality
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Back to top hover effect
backToTop.addEventListener('mouseenter', () => {
    backToTop.style.transform = 'translateY(-8px) scale(1.1)';
    backToTop.style.boxShadow = '0 0 40px rgba(212, 175, 55, 0.9)';
});

backToTop.addEventListener('mouseleave', () => {
    backToTop.style.transform = 'translateY(0) scale(1)';
    backToTop.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.4)';
});

// ========================================
// 3D MOUSE MOVE EFFECTS
// ========================================

// Enhanced 3D mouse move effect for hero section
document.querySelector('.hero').addEventListener('mousemove', (e) => {
    const hero = document.querySelector('.hero');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 30;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 30;
    
    hero.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Reset hero transform when mouse leaves
document.querySelector('.hero').addEventListener('mouseleave', () => {
    document.querySelector('.hero').style.transform = 'rotateY(0deg) rotateX(0deg)';
});

// 3D card hover effects with gold shine
document.querySelectorAll('.service-card, .feature-card, .info-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const cardRect = card.getBoundingClientRect();
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const cardCenterY = cardRect.top + cardRect.height / 2;
        
        const rotateX = (e.clientY - cardCenterY) / 25;
        const rotateY = (cardCenterX - e.clientX) / 25;
        
        // Add gold shine effect
        const shineX = (e.clientX - cardRect.left) / cardRect.width * 100;
        const shineY = (e.clientY - cardRect.top) / cardRect.height * 100;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(50px)`;
        card.style.background = `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(212, 175, 55, 0.2), transparent 70%)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(40px)';
        card.style.background = 'rgba(255, 255, 255, 0.03)';
    });
});

// ========================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ========================================

// Enhanced smooth scrolling with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 100;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// PERFORMANCE OPTIMIZATIONS
// ========================================

// Debounce scroll events
function debounce(func, wait = 20) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Use debounced version for scroll events
const debouncedReveal = debounce(revealSections);
window.addEventListener('scroll', debouncedReveal);

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
        }
    });
});

// Observe lazy images
document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ========================================
// ACCESSIBILITY IMPROVEMENTS
// ========================================

// Keyboard navigation for gallery categories
categoryBtns.forEach(btn => {
    btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            btn.click();
        }
    });
});

// Focus management for lightbox
lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
    if (e.key === 'Tab') {
        // Keep focus within lightbox
        if (e.shiftKey && document.activeElement === closeBtn) {
            e.preventDefault();
            // Focus would go to last element
        }
    }
});

// Skip to content for accessibility
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: #d4af37;
    color: #1a120b;
    padding: 8px;
    text-decoration: none;
    border-radius: 4px;
    z-index: 10000;
    transition: top 0.3s;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// ========================================
// CONSOLE MESSAGES (Professional)
// ========================================

console.log('%c✨ Izzah\'s Henna - Luxury Mehendi Artist ✨', 'color: #d4af37; font-size: 22px; font-weight: bold; text-shadow: 0 0 10px rgba(212, 175, 55, 0.7);');
console.log('%cWelcome to our premium gold-themed henna website!', 'color: #f9d689; font-size: 17px; font-weight: 500;');
console.log('%cFor booking inquiries, please use the WhatsApp button.', 'color: #4caf50; font-size: 15px;');
console.log('%c💼 Business: Izzah\'s Henna | 📍 Tiruvannamalai | 📱 WhatsApp Booking System', 'color: #d4af37; font-size: 14px;');

// ========================================
// ERROR HANDLING
// ========================================

// Handle missing video file gracefully
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
    heroVideo.addEventListener('error', () => {
        console.warn('Hero video failed to load. Using fallback animation.');
        // You can add a fallback image here if needed
        document.querySelector('.video-fallback').style.display = 'block';
    });
}

// Handle missing gallery images/videos
galleryItems.forEach(item => {
    if (item.querySelector('img')) {
        const img = item.querySelector('img');
        img.addEventListener('error', () => {
            console.warn(`Gallery image failed to load: ${img.src}`);
            // Add placeholder or hide the item
            item.style.display = 'none';
        });
    }
    
    if (item.querySelector('video')) {
        const video = item.querySelector('video');
        video.addEventListener('error', () => {
            console.warn(`Gallery video failed to load: ${video.src}`);
            // Hide video item
            item.style.display = 'none';
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ Izzah\'s Henna website initialized successfully!');
    
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
            el.classList.add('visible');
        });
    }, 500);
    
    // Set up intersection observers for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements for animations
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });
});