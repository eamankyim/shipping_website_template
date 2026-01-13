// Rotating Hero Text Animation
document.addEventListener('DOMContentLoaded', function() {
    const rotatingTexts = document.querySelectorAll('.rotating-text');
    let currentIndex = 0;
    let rotationInterval;

    function rotateHeroText() {
        if (rotatingTexts.length === 0) return;
        
        // Remove active class from current text
        rotatingTexts[currentIndex].classList.remove('active');
        
        // Move to next text
        currentIndex = (currentIndex + 1) % rotatingTexts.length;
        
        // Add active class to next text
        rotatingTexts[currentIndex].classList.add('active');
    }

    // Start rotating text animation
    if (rotatingTexts.length > 0) {
        // Set initial active state
        rotatingTexts[0].classList.add('active');
        
        // Start rotation after initial display
        setTimeout(() => {
            rotationInterval = setInterval(rotateHeroText, 3000); // Change text every 3 seconds
        }, 2000);
    }
});

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// Track & Trace Modal
const trackLink = document.querySelector('.track-link');
const trackModal = document.getElementById('trackModal');
const closeModal = document.querySelector('.close-modal');

if (trackLink) {
    trackLink.addEventListener('click', (e) => {
        e.preventDefault();
        trackModal.classList.add('active');
    });
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        trackModal.classList.remove('active');
    });
}

// Close modal when clicking outside
if (trackModal) {
    trackModal.addEventListener('click', (e) => {
        if (e.target === trackModal) {
            trackModal.classList.remove('active');
        }
    });
}

// Track Form Submission
const trackForm = document.querySelector('.track-form');
if (trackForm) {
    trackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const trackingType = document.getElementById('trackingType').value;
        const referenceNumber = document.getElementById('referenceNumber').value;
        
        if (trackingType && referenceNumber) {
            alert(`Tracking ${trackingType} with reference: ${referenceNumber}`);
            // Here you would typically make an API call to track the shipment
        }
    });
}

// Cookie Consent
const cookieConsent = document.getElementById('cookieConsent');
const acceptCookies = document.getElementById('acceptCookies');
const declineCookies = document.getElementById('declineCookies');

// Check if user has already made a choice
if (!localStorage.getItem('cookieConsent')) {
    if (cookieConsent) {
        cookieConsent.classList.add('active');
    }
}

if (acceptCookies) {
    acceptCookies.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'accepted');
        cookieConsent.classList.remove('active');
    });
}

if (declineCookies) {
    declineCookies.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'declined');
        cookieConsent.classList.remove('active');
    });
}

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        if (email) {
            alert(`Thank you for subscribing with ${email}!`);
            newsletterForm.reset();
        }
    });
}

// Smooth Scroll for anchor links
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

// Dropdown menu enhancement for mobile
const dropdownItems = document.querySelectorAll('.nav-item.dropdown');
dropdownItems.forEach(item => {
    const link = item.querySelector('.nav-link');
    if (link && window.innerWidth <= 768) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const dropdown = item.querySelector('.dropdown-menu');
            if (dropdown) {
                dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
            }
        });
    }
});

// Region filter functionality (if needed)
const regionItems = document.querySelectorAll('.regions-list li');
regionItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all items
        regionItems.forEach(li => li.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');
        
        // Filter locations based on region
        const regionName = item.textContent.trim();
        const locationCards = document.querySelectorAll('.location-card');
        
        locationCards.forEach(card => {
            const cardTitle = card.querySelector('h3').textContent.trim();
            if (regionName === 'All' || cardTitle.includes(regionName)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Add scroll effect to header
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// News Carousel Navigation
const carouselContainer = document.querySelector('.carousel-container');
const prevArrow = document.querySelector('.prev-arrow');
const nextArrow = document.querySelector('.next-arrow');

if (carouselContainer && prevArrow && nextArrow) {
    const cardWidth = 380 + 30; // card width + gap
    
    prevArrow.addEventListener('click', () => {
        carouselContainer.scrollBy({
            left: -cardWidth,
            behavior: 'smooth'
        });
    });
    
    nextArrow.addEventListener('click', () => {
        carouselContainer.scrollBy({
            left: cardWidth,
            behavior: 'smooth'
        });
    });
}

// Audio Player Controls (if needed)
const playBtn = document.querySelector('.play-btn');
if (playBtn) {
    playBtn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-play')) {
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
        } else {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        }
    });
}

// Solutions Carousel Auto-Slide - Infinite Loop
const solutionsCarousel = document.getElementById('solutionsCarousel');
const solutionsPrev = document.getElementById('solutionsPrev');
const solutionsNext = document.getElementById('solutionsNext');
let solutionsCurrentIndex = 0;
let solutionsAutoSlideInterval;
let isTransitioning = false;

if (solutionsCarousel) {
    const solutionCards = solutionsCarousel.querySelectorAll('.solution-card');
    const totalCards = solutionCards.length;
    
    // Clone all cards for infinite loop
    solutionCards.forEach(card => {
        const clone = card.cloneNode(true);
        solutionsCarousel.appendChild(clone);
    });

    function getCardsPerView() {
        return window.innerWidth <= 768 ? 1 : 2;
    }

    function updateSolutionsCarousel(smooth = true) {
        const cardsPerView = getCardsPerView();
        const cardWidth = (100 / cardsPerView);
        const translateX = -(solutionsCurrentIndex * cardWidth);
        
        if (!smooth) {
            solutionsCarousel.style.transition = 'none';
        } else {
            solutionsCarousel.style.transition = 'transform 0.5s ease';
        }
        
        solutionsCarousel.style.transform = `translateX(${translateX}%)`;
    }

    function nextSolutionsSlide() {
        if (isTransitioning) return;
        
        const cardsPerView = getCardsPerView();
        solutionsCurrentIndex++;
        updateSolutionsCarousel(true);
        
        // When we reach the end of original cards, instantly reset to start
        if (solutionsCurrentIndex >= totalCards) {
            isTransitioning = true;
            setTimeout(() => {
                solutionsCurrentIndex = 0;
                updateSolutionsCarousel(false);
                setTimeout(() => {
                    isTransitioning = false;
                }, 50);
            }, 500);
        }
    }

    function prevSolutionsSlide() {
        if (isTransitioning) return;
        
        if (solutionsCurrentIndex <= 0) {
            solutionsCurrentIndex = totalCards;
            updateSolutionsCarousel(false);
            setTimeout(() => {
                solutionsCurrentIndex = totalCards - 1;
                updateSolutionsCarousel(true);
            }, 50);
        } else {
            solutionsCurrentIndex--;
            updateSolutionsCarousel(true);
        }
    }

    function startAutoSlide() {
        solutionsAutoSlideInterval = setInterval(nextSolutionsSlide, 4000); // Auto-slide every 4 seconds
    }

    function stopAutoSlide() {
        clearInterval(solutionsAutoSlideInterval);
    }

    if (solutionsNext) {
        solutionsNext.addEventListener('click', () => {
            nextSolutionsSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }

    if (solutionsPrev) {
        solutionsPrev.addEventListener('click', () => {
            prevSolutionsSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }

    // Pause auto-slide on hover
    solutionsCarousel.addEventListener('mouseenter', stopAutoSlide);
    solutionsCarousel.addEventListener('mouseleave', startAutoSlide);

    // Handle window resize
    window.addEventListener('resize', () => {
        updateSolutionsCarousel(false);
    });

    // Initialize
    updateSolutionsCarousel(false);
    startAutoSlide();
}

// Intersection Observer for fade-in animations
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

// Observe all cards and sections
document.querySelectorAll('.market-card, .solution-card, .why-card, .feature-item, .location-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

