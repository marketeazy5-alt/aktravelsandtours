// Global Variables
let currentTestimonialIndex = 0;
let currentGalleryIndex = 0;
let testimonials = [];
let services = [];
let galleryItems = [];
let socialProofNotifications = [];
let customerPhotos = [];
let isAdminAuthenticated = false;

// Theme Management
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.themeIcon = document.getElementById('theme-icon');
        this.body = document.body;
        
        this.init();
    }
    
    init() {
        // Load saved theme or default to dark mode
        const savedTheme = localStorage.getItem('theme') || 'dark-mode';
        this.setTheme(savedTheme);
        
        // Theme toggle event listener
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }
    
    setTheme(theme) {
        this.body.className = theme;
        const isDark = theme === 'dark-mode';
        
        this.themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('theme', theme);
        
        // Update header background based on theme
        this.updateHeader();
    }
    
    toggleTheme() {
        const currentTheme = this.body.classList.contains('dark-mode') ? 'dark-mode' : 'light-mode';
        const newTheme = currentTheme === 'dark-mode' ? 'light-mode' : 'dark-mode';
        this.setTheme(newTheme);
    }
    
    updateHeader() {
        const header = document.getElementById('header');
        const isDark = this.body.classList.contains('dark-mode');
        
        if (isDark) {
            header.style.background = 'rgba(14, 58, 80, 0.95)';
        } else {
            header.style.background = 'rgba(240, 248, 255, 0.95)';
        }
    }
}

// Navigation Management
class NavigationManager {
    constructor() {
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }
    
    init() {
        // Mobile navigation toggle
        this.navToggle.addEventListener('click', () => {
            this.toggleMobileNav();
        });
        
        // Close mobile nav when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileNav();
            });
        });
        
        // Smooth scrolling for navigation links
        this.setupSmoothScrolling();
        
        // Header scroll effect
        this.setupScrollEffect();
    }
    
    toggleMobileNav() {
        this.navMenu.classList.toggle('active');
        const icon = this.navToggle.querySelector('i');
        
        if (this.navMenu.classList.contains('active')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    }
    
    closeMobileNav() {
        this.navMenu.classList.remove('active');
        this.navToggle.querySelector('i').className = 'fas fa-bars';
    }
    
    setupSmoothScrolling() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.getElementById('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    setupScrollEffect() {
        let lastScrollTop = 0;
        const header = document.getElementById('header');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }
}

// Gallery Management
class GalleryManager {
    constructor() {
        this.gallerySlider = document.getElementById('gallery-slider');
        this.prevBtn = document.getElementById('gallery-prev');
        this.nextBtn = document.getElementById('gallery-next');
        
        this.currentIndex = 0;
        this.touchStartX = 0;
        this.touchEndX = 0;
        
        this.init();
    }
    
    init() {
        // Get updated elements after DOM load
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.indicators = document.querySelectorAll('.indicator');
        
        if (!this.galleryItems.length || !this.indicators.length) return;
        
        // Button controls
        this.prevBtn?.addEventListener('click', () => this.previousSlide());
        this.nextBtn?.addEventListener('click', () => this.nextSlide());
        
        // Indicator controls
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Touch controls
        this.setupTouchControls();
        
        // Auto-play
        this.startAutoPlay();
        
        // Pause auto-play on hover
        this.gallerySlider?.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.gallerySlider?.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    setupTouchControls() {
        this.gallerySlider.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        this.gallerySlider.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });
        
        // Mouse drag support
        let isDragging = false;
        let startX = 0;
        
        this.gallerySlider.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
            this.gallerySlider.style.cursor = 'grabbing';
        });
        
        this.gallerySlider.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });
        
        this.gallerySlider.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            this.gallerySlider.style.cursor = 'grab';
            
            const endX = e.clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.previousSlide();
                }
            }
        });
    }
    
    handleSwipe() {
        const swipeThreshold = 50;
        const diff = this.touchStartX - this.touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }
    
    goToSlide(index) {
        if (!this.galleryItems.length || !this.indicators.length) return;
        
        this.galleryItems[this.currentIndex]?.classList.remove('active');
        this.indicators[this.currentIndex]?.classList.remove('active');
        
        this.currentIndex = index;
        
        this.galleryItems[this.currentIndex]?.classList.add('active');
        this.indicators[this.currentIndex]?.classList.add('active');
    }
    
    nextSlide() {
        if (!this.galleryItems.length) return;
        const nextIndex = (this.currentIndex + 1) % this.galleryItems.length;
        this.goToSlide(nextIndex);
    }
    
    previousSlide() {
        if (!this.galleryItems.length) return;
        const prevIndex = (this.currentIndex - 1 + this.galleryItems.length) % this.galleryItems.length;
        this.goToSlide(prevIndex);
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

// Testimonials Manager
class TestimonialsManager {
    constructor() {
        this.slider = document.getElementById('testimonials-slider');
        this.prevBtn = document.getElementById('testimonial-prev');
        this.nextBtn = document.getElementById('testimonial-next');
        this.currentIndex = 0;
        this.testimonials = this.loadTestimonials();
        
        this.init();
    }
    
    init() {
        this.renderTestimonials();
        
        this.prevBtn.addEventListener('click', () => this.previousTestimonial());
        this.nextBtn.addEventListener('click', () => this.nextTestimonial());
        
        // Auto-advance testimonials
        setInterval(() => {
            this.nextTestimonial();
        }, 7000);
    }
    
    loadTestimonials() {
        const saved = localStorage.getItem('testimonials');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return [
            {
                id: 1,
                name: "Muhammad Ali Tanoli",
                location: "New York, USA",
                text: "Ak Travels made our Dubai trip absolutely perfect! Every detail was handled with care and professionalism. Highly recommended!",
                rating: 5
            },
            {
                id: 2,
                name: "Ahmed Hassan",
                location: "London, UK",
                text: "Outstanding service from start to finish. The team went above and beyond to ensure our family vacation was memorable.",
                rating: 5
            },
            {
                id: 3,
                name: "Sara Zahra",
                location: "Madrid, Spain",
                text: "Professional, reliable, and friendly. Ak Travels exceeded all our expectations. Will definitely book with them again!",
                rating: 5
            }
        ];
    }
    
    renderTestimonials() {
        this.slider.innerHTML = '';
        
        this.testimonials.forEach((testimonial, index) => {
            const testimonialElement = document.createElement('div');
            testimonialElement.className = `testimonial-item ${index === 0 ? 'active' : ''}`;
            
            const stars = '★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating);
            
            testimonialElement.innerHTML = `
                <p class="testimonial-text">"${testimonial.text}"</p>
                <h4 class="testimonial-author">${testimonial.name}</h4>
                <p class="testimonial-location">${testimonial.location}</p>
                <div class="testimonial-rating">
                    ${stars.split('').map(star => `<i class="fas fa-star${star === '☆' ? '-o' : ''}">${star}</i>`).join('')}
                </div>
            `;
            
            this.slider.appendChild(testimonialElement);
        });
    }
    
    nextTestimonial() {
        const items = this.slider.querySelectorAll('.testimonial-item');
        items[this.currentIndex].classList.remove('active');
        
        this.currentIndex = (this.currentIndex + 1) % items.length;
        items[this.currentIndex].classList.add('active');
    }
    
    previousTestimonial() {
        const items = this.slider.querySelectorAll('.testimonial-item');
        items[this.currentIndex].classList.remove('active');
        
        this.currentIndex = (this.currentIndex - 1 + items.length) % items.length;
        items[this.currentIndex].classList.add('active');
    }
}

// Services Manager
class ServicesManager {
    constructor() {
        this.servicesGrid = document.getElementById('services-grid');
        this.services = this.loadServices();
        
        this.init();
    }
    
    init() {
        this.renderServices();
    }
    
    loadServices() {
        const saved = localStorage.getItem('services');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return [
            {
                id: 1,
                title: "Luxury Tours",
                description: "Experience the finest accommodations, exclusive destinations, and personalized service with our luxury tour packages.",
                icon: "fas fa-crown"
            },
            {
                id: 2,
                title: "Adventure Expeditions",
                description: "Embark on thrilling adventures and explore the world's most exciting destinations with our expert guides.",
                icon: "fas fa-mountain"
            },
            {
                id: 3,
                title: "Family Vacations",
                description: "Create lasting memories with perfectly planned family trips that cater to all ages and interests.",
                icon: "fas fa-users"
            },
            {
                id: 4,
                title: "Custom Packages",
                description: "Tailored travel experiences designed specifically for your preferences, budget, and travel style.",
                icon: "fas fa-cog"
            }
        ];
    }
    
    renderServices() {
        this.servicesGrid.innerHTML = '';
        
        this.services.forEach((service, index) => {
            const serviceElement = document.createElement('div');
            serviceElement.className = 'service-card';
            serviceElement.style.animationDelay = `${index * 0.1}s`;
            
            serviceElement.innerHTML = `
                <i class="${service.icon} service-icon"></i>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
            `;
            
            this.servicesGrid.appendChild(serviceElement);
        });
    }
}

// Tours Manager
class ToursManager {
    constructor() {
        this.toursGrid = document.getElementById('tours-grid');
        this.tours = this.loadTours();
        this.init();
    }
    
    init() {
        this.renderTours();
    }
    
    loadTours() {
        const saved = localStorage.getItem('tours');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return [
            {
                id: 1,
                title: "Maldives Paradise",
                destination: "Maldives",
                duration: 7,
                price: 2499,
                description: "Experience luxury overwater villas, pristine beaches, and world-class diving in the tropical paradise of Maldives.",
                image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "luxury"
            },
            {
                id: 2,
                title: "Dubai Explorer",
                destination: "Dubai, UAE",
                duration: 5,
                price: 1299,
                description: "Discover the modern marvels of Dubai, from towering skyscrapers to luxury shopping and desert adventures.",
                image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "luxury"
            },
            {
                id: 3,
                title: "Nepal Adventure",
                destination: "Kathmandu, Nepal",
                duration: 14,
                price: 1899,
                description: "Trek through the Himalayas, explore ancient temples, and experience the rich culture of Nepal.",
                image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                category: "adventure"
            }
        ];
    }
    
    renderTours() {
        this.toursGrid.innerHTML = '';
        
        this.tours.forEach((tour, index) => {
            const tourElement = document.createElement('div');
            tourElement.className = 'tour-card';
            tourElement.style.animationDelay = `${index * 0.1}s`;
            
            tourElement.innerHTML = `
                <div class="tour-image-container">
                    <img src="${tour.image}" alt="${tour.title}" class="tour-image" loading="lazy">
                    <div class="tour-badge">${tour.category}</div>
                </div>
                <div class="tour-content">
                    <div class="tour-header">
                        <h3 class="tour-title">${tour.title}</h3>
                        <div class="tour-price">$${tour.price}</div>
                    </div>
                    <div class="tour-destination">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${tour.destination}</span>
                    </div>
                    <p class="tour-description">${tour.description}</p>
                    <div class="tour-details">
                        <div class="tour-duration">
                            <i class="fas fa-clock"></i>
                            <span>${tour.duration} days</span>
                        </div>
                        <button class="tour-book-btn" onclick="bookTour(${tour.id})">
                            Book Now
                        </button>
                    </div>
                </div>
            `;
            
            this.toursGrid.appendChild(tourElement);
        });
    }
}

// Book Tour Function
function bookTour(tourId) {
    // Scroll to contact section for booking
    scrollToSection('contact');
    
    // Pre-fill contact form with tour info
    const tour = JSON.parse(localStorage.getItem('tours') || '[]').find(t => t.id === tourId);
    if (tour) {
        const serviceSelect = document.getElementById('service');
        const messageField = document.getElementById('message');
        
        if (serviceSelect) {
            serviceSelect.value = 'other';
        }
        if (messageField) {
            messageField.value = `I'm interested in booking the ${tour.title} tour (${tour.duration} days, $${tour.price}). Please provide more details.`;
        }
    }
}

// Social Proof Manager
class SocialProofManager {
    constructor() {
        this.tickerContainer = document.getElementById('ticker-items');
        this.customerPhotosContainer = document.getElementById('customer-photos');
        this.totalBookingsEl = document.getElementById('total-bookings');
        this.activeToursEl = document.getElementById('active-tours');
        this.satisfactionRateEl = document.getElementById('satisfaction-rate');
        
        this.notifications = this.loadNotifications();
        this.stats = this.loadStats();
        this.customerPhotos = this.loadCustomerPhotos();
        
        this.init();
    }
    
    init() {
        this.setupTicker();
        this.renderCustomerPhotos();
        this.animateStats();
    }
    
    loadNotifications() {
        const saved = localStorage.getItem('socialProofNotifications');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return [
            "Someone just booked a luxury tour to Dubai!",
            "A family vacation to Turkey was just confirmed!",
            "Adventure expedition to Nepal - booking confirmed!",
            "Custom package to Europe just booked!",
            "Luxury tour to Maldives - confirmed booking!"
        ];
    }
    
    loadStats() {
        const saved = localStorage.getItem('liveStats');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return {
            totalBookings: 1247,
            activeTours: 23,
            satisfactionRate: "98%"
        };
    }
    
    loadCustomerPhotos() {
    // Always refresh customer photos (skip old localStorage cache)
    const photos = [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        "https://t4.ftcdn.net/jpg/03/25/73/59/360_F_325735908_TkxHU7okor9CTWHBhkGfdRumONWfIDEb.jpg", // ✅ New 2nd image
        "https://images.stockcake.com/public/a/3/9/a398c3fc-790b-4c2c-8715-c8d5c627b08a_large/smiling-professional-man-stockcake.jpg",
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&crop=face",
        "https://t4.ftcdn.net/jpg/06/74/23/85/360_F_674238560_CDDAIEhTRwdQRY88blPRJMcvTlA8DlKP.jpg"
    ];

    // Optional: Update localStorage so it sticks for the visitor
    localStorage.setItem('customerPhotos', JSON.stringify(photos));
    return photos;
}

    
    setupTicker() {
        if (!this.tickerContainer) return;
        
        // Create ticker content
        const tickerContent = this.notifications.map(notification => `
            <span class="ticker-item">
                <i class="fas fa-check-circle"></i>
                ${notification}
            </span>
        `).join('');
        
        // Duplicate content for seamless scrolling
        this.tickerContainer.innerHTML = tickerContent + tickerContent;
    }
    
    renderCustomerPhotos() {
        this.customerPhotosContainer.innerHTML = '';
        
        this.customerPhotos.forEach((photo, index) => {
            const photoElement = document.createElement('div');
            photoElement.className = 'customer-photo';
            photoElement.style.animationDelay = `${index * 0.1}s`;
            
            photoElement.innerHTML = `<img src="${photo}" alt="Happy Customer" loading="lazy">`;
            
            this.customerPhotosContainer.appendChild(photoElement);
        });
    }
    
    animateStats() {
        this.animateNumber(this.totalBookingsEl, 0, this.stats.totalBookings, 2000);
        this.animateNumber(this.activeToursEl, 0, this.stats.activeTours, 1500);
        
        setTimeout(() => {
            this.satisfactionRateEl.textContent = this.stats.satisfactionRate;
        }, 1000);
    }
    
    animateNumber(element, start, end, duration) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
}

// Contact Form Manager
class ContactFormManager {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.init();
    }
    
    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }
    
    handleSubmit() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        const submitBtn = this.form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            submitBtn.style.background = '#4caf50';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                this.form.reset();
            }, 2000);
        }, 1500);
    }
}

// Maps Integration
class MapsManager {
    constructor() {
        this.mapElement = document.getElementById('map');
        this.init();
    }
    
    init() {
        // Initialize map when Google Maps API is loaded
        if (typeof google !== 'undefined') {
            this.initMap();
        } else {
            // Fallback if Google Maps is not available
            this.showMapFallback();
        }
    }
    
    initMap() {
        const map = new google.maps.Map(this.mapElement, {
            zoom: 6,
            center: { lat: 24.8607, lng: 67.0011 }, // Karachi coordinates
            styles: [
                {
                    "featureType": "all",
                    "elementType": "geometry.fill",
                    "stylers": [{"weight": "2.00"}]
                },
                {
                    "featureType": "all",
                    "elementType": "geometry.stroke",
                    "stylers": [{"color": "#9c9c9c"}]
                },
                {
                    "featureType": "all",
                    "elementType": "labels.text",
                    "stylers": [{"visibility": "on"}]
                }
            ]
        });
        
        // Main office marker (Karachi)
        const karachiMarker = new google.maps.Marker({
            position: { lat: 24.8607, lng: 67.0011 },
            map: map,
            title: 'Ak Travels & Tours - Main Office',
            icon: {
                url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png'
            }
        });
        
        // Qatar office marker
        const qatarMarker = new google.maps.Marker({
            position: { lat: 25.2854, lng: 51.5310 },
            map: map,
            title: 'Ak Travels & Tours - Qatar Office',
            icon: {
                url: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png'
            }
        });
        
        // Info windows
        const karachiInfo = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px;">
                    <h4>Main Office</h4>
                    <p>Karachi, Pakistan</p>
                    <p><strong>Phone:</strong> <a href="tel:+923153800777">+92 315 3800777</a></p>
                    <p><strong>Email:</strong> aktravelandtours25@gmail.com</p>
                </div>
            `
        });
        
        const qatarInfo = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px;">
                    <h4>Qatar Office</h4>
                    <p>Doha, Qatar</p>
                    <p><strong>Phone:</strong> +92 315 3800777</p>
                    <p><strong>Email:</strong> aktravelandtours25@gmail.com</p>
                </div>
            `
        });
        
        karachiMarker.addListener('click', () => {
            karachiInfo.open(map, karachiMarker);
        });
        
        qatarMarker.addListener('click', () => {
            qatarInfo.open(map, qatarMarker);
        });
    }
    
    showMapFallback() {
        this.mapElement.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: var(--secondary-bg); color: var(--primary-text); text-align: center; padding: 20px; border-radius: 12px;">
                <div>
                    <i class="fas fa-map-marker-alt" style="font-size: 3rem; color: var(--primary-accent); margin-bottom: 16px;"></i>
                    <h3>Our Locations</h3>
                    <p><strong>Main Office:</strong> Karachi, Pakistan</p>
                    <p><strong>Qatar Office:</strong> Doha, Qatar</p>
                    <p><strong>Phone:</strong> <a href="tel:+923153800777" style="color: var(--primary-accent);">+92 315 3800777</a></p>
                </div>
            </div>
        `;
    }
}

// Admin Panel Manager
class AdminPanelManager {
    constructor() {
        this.adminPanel = document.getElementById('admin-panel');
        this.adminAccess = document.getElementById('admin-access');
        this.adminClose = document.getElementById('admin-close');
        this.adminOverlay = document.getElementById('admin-overlay');
        this.adminAuth = document.getElementById('admin-auth');
        this.adminContent = document.getElementById('admin-content');
        this.adminPassword = document.getElementById('admin-password');
        this.adminLogin = document.getElementById('admin-login');
        
        this.correctPassword = 'AK_Tr@v3ls_S3cr3t_2025!';
        this.isAuthenticated = false;
        
        this.init();
    }
    
    init() {
        // Admin panel access
        this.adminAccess.addEventListener('click', () => {
            this.showAdminPanel();
        });
        
        // Close admin panel
        this.adminClose.addEventListener('click', () => {
            this.hideAdminPanel();
        });
        
        this.adminOverlay.addEventListener('click', () => {
            this.hideAdminPanel();
        });
        
        // Admin login
        this.adminLogin.addEventListener('click', () => {
            this.authenticateAdmin();
        });
        
        this.adminPassword.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.authenticateAdmin();
            }
        });
        
        // Tab navigation
        this.setupTabNavigation();
        
        // Form handlers
        this.setupFormHandlers();
        
        // Load admin data
        this.loadAdminData();
    }
    
    showAdminPanel() {
        this.adminPanel.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        if (!this.isAuthenticated) {
            this.adminAuth.style.display = 'block';
            this.adminContent.style.display = 'none';
            this.adminPassword.focus();
        } else {
            this.adminAuth.style.display = 'none';
            this.adminContent.style.display = 'block';
        }
    }
    
    hideAdminPanel() {
        this.adminPanel.style.display = 'none';
        document.body.style.overflow = '';
        this.adminPassword.value = '';
    }
    
    authenticateAdmin() {
        const password = this.adminPassword.value;
        
        if (password === this.correctPassword) {
            this.isAuthenticated = true;
            this.adminAuth.style.display = 'none';
            this.adminContent.style.display = 'block';
            this.loadAdminData();
        } else {
            this.adminPassword.value = '';
            this.adminPassword.placeholder = 'Incorrect password';
            this.adminPassword.style.borderColor = '#f44336';
            
            setTimeout(() => {
                this.adminPassword.placeholder = 'Password';
                this.adminPassword.style.borderColor = '';
            }, 2000);
        }
    }
    
    setupTabNavigation() {
        const tabs = document.querySelectorAll('.admin-tab');
        const tabContents = document.querySelectorAll('.admin-tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.dataset.tab;
                
                // Remove active class from all tabs and contents
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked tab and corresponding content
                tab.classList.add('active');
                document.getElementById(`${targetTab}-tab`).classList.add('active');
            });
        });
    }
    
    setupFormHandlers() {
        // Services
        document.getElementById('add-service').addEventListener('click', () => {
            this.addService();
        });
        
        // Testimonials
        document.getElementById('add-testimonial').addEventListener('click', () => {
            this.addTestimonial();
        });
        
        // Company info
        document.getElementById('update-company').addEventListener('click', () => {
            this.updateCompanyInfo();
        });
        
        // Tours
        document.getElementById('add-tour').addEventListener('click', () => {
            this.addTour();
        });
        
        // Social proof
        document.getElementById('update-stats').addEventListener('click', () => {
            this.updateStats();
        });
        
        document.getElementById('add-notification').addEventListener('click', () => {
            this.addNotification();
        });
    }
    
    loadAdminData() {
        this.loadServicesAdmin();
        this.loadToursAdmin();
        this.loadTestimonialsAdmin();
        this.loadCompanyInfoAdmin();
        this.loadSocialProofAdmin();
    }
    
    // Services Management
    addService() {
        const title = document.getElementById('service-title').value;
        const description = document.getElementById('service-description').value;
        const icon = document.getElementById('service-icon').value;
        
        if (!title || !description || !icon) {
            alert('Please fill all fields');
            return;
        }
        
        const services = JSON.parse(localStorage.getItem('services') || '[]');
        const newService = {
            id: Date.now(),
            title,
            description,
            icon
        };
        
        services.push(newService);
        localStorage.setItem('services', JSON.stringify(services));
        
        // Clear form
        document.getElementById('service-title').value = '';
        document.getElementById('service-description').value = '';
        document.getElementById('service-icon').value = '';
        
        // Reload services
        this.loadServicesAdmin();
        
        // Update frontend
        const servicesManager = new ServicesManager();
    }
    
    loadServicesAdmin() {
        const services = JSON.parse(localStorage.getItem('services') || '[]');
        const servicesList = document.getElementById('services-list');
        
        servicesList.innerHTML = '';
        
        services.forEach(service => {
            const serviceItem = document.createElement('div');
            serviceItem.className = 'admin-list-item';
            
            serviceItem.innerHTML = `
                <div class="admin-list-item-content">
                    <h5>${service.title}</h5>
                    <p>${service.description}</p>
                    <small>Icon: ${service.icon}</small>
                </div>
                <div class="admin-list-item-actions">
                    <button onclick="adminPanel.editService(${service.id})">Edit</button>
                    <button class="delete" onclick="adminPanel.deleteService(${service.id})">Delete</button>
                </div>
            `;
            
            servicesList.appendChild(serviceItem);
        });
    }
    
    deleteService(id) {
        if (confirm('Are you sure you want to delete this service?')) {
            let services = JSON.parse(localStorage.getItem('services') || '[]');
            services = services.filter(service => service.id !== id);
            localStorage.setItem('services', JSON.stringify(services));
            
            this.loadServicesAdmin();
            const servicesManager = new ServicesManager();
        }
    }
    
    // Tours Management
    addTour() {
        const title = document.getElementById('tour-title').value;
        const destination = document.getElementById('tour-destination').value;
        const duration = parseInt(document.getElementById('tour-duration').value);
        const price = parseFloat(document.getElementById('tour-price').value);
        const description = document.getElementById('tour-description').value;
        const image = document.getElementById('tour-image').value;
        const category = document.getElementById('tour-category').value;
        
        if (!title || !destination || !duration || !price || !description || !image || !category) {
            alert('Please fill all fields');
            return;
        }
        
        const tours = JSON.parse(localStorage.getItem('tours') || '[]');
        const newTour = {
            id: Date.now(),
            title,
            destination,
            duration,
            price,
            description,
            image,
            category
        };
        
        tours.push(newTour);
        localStorage.setItem('tours', JSON.stringify(tours));
        
        // Clear form
        document.getElementById('tour-title').value = '';
        document.getElementById('tour-destination').value = '';
        document.getElementById('tour-duration').value = '';
        document.getElementById('tour-price').value = '';
        document.getElementById('tour-description').value = '';
        document.getElementById('tour-image').value = '';
        document.getElementById('tour-category').value = '';
        
        // Reload tours
        this.loadToursAdmin();
        
        // Update frontend
        const toursManager = new ToursManager();
    }
    
    loadToursAdmin() {
        const tours = JSON.parse(localStorage.getItem('tours') || '[]');
        const toursList = document.getElementById('tours-list');
        
        toursList.innerHTML = '';
        
        tours.forEach(tour => {
            const tourItem = document.createElement('div');
            tourItem.className = 'admin-list-item';
            
            tourItem.innerHTML = `
                <div class="admin-list-item-content">
                    <h5>${tour.title} - ${tour.destination}</h5>
                    <p>${tour.description}</p>
                    <small>Duration: ${tour.duration} days | Price: $${tour.price} | Category: ${tour.category}</small>
                </div>
                <div class="admin-list-item-actions">
                    <button onclick="adminPanel.editTour(${tour.id})">Edit</button>
                    <button class="delete" onclick="adminPanel.deleteTour(${tour.id})">Delete</button>
                </div>
            `;
            
            toursList.appendChild(tourItem);
        });
    }
    
    deleteTour(id) {
        if (confirm('Are you sure you want to delete this tour?')) {
            let tours = JSON.parse(localStorage.getItem('tours') || '[]');
            tours = tours.filter(tour => tour.id !== id);
            localStorage.setItem('tours', JSON.stringify(tours));
            
            this.loadToursAdmin();
            const toursManager = new ToursManager();
        }
    }
    
    // Testimonials Management
    addTestimonial() {
        const name = document.getElementById('testimonial-name').value;
        const location = document.getElementById('testimonial-location').value;
        const text = document.getElementById('testimonial-text').value;
        const rating = parseInt(document.getElementById('testimonial-rating').value);
        
        if (!name || !location || !text || !rating) {
            alert('Please fill all fields');
            return;
        }
        
        const testimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
        const newTestimonial = {
            id: Date.now(),
            name,
            location,
            text,
            rating
        };
        
        testimonials.push(newTestimonial);
        localStorage.setItem('testimonials', JSON.stringify(testimonials));
        
        // Clear form
        document.getElementById('testimonial-name').value = '';
        document.getElementById('testimonial-location').value = '';
        document.getElementById('testimonial-text').value = '';
        document.getElementById('testimonial-rating').value = '';
        
        // Reload testimonials
        this.loadTestimonialsAdmin();
        
        // Update frontend
        const testimonialsManager = new TestimonialsManager();
    }
    
    loadTestimonialsAdmin() {
        const testimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
        const testimonialsList = document.getElementById('testimonials-list');
        
        testimonialsList.innerHTML = '';
        
        testimonials.forEach(testimonial => {
            const testimonialItem = document.createElement('div');
            testimonialItem.className = 'admin-list-item';
            
            testimonialItem.innerHTML = `
                <div class="admin-list-item-content">
                    <h5>${testimonial.name} - ${testimonial.location}</h5>
                    <p>${testimonial.text}</p>
                    <small>Rating: ${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}</small>
                </div>
                <div class="admin-list-item-actions">
                    <button onclick="adminPanel.editTestimonial(${testimonial.id})">Edit</button>
                    <button class="delete" onclick="adminPanel.deleteTestimonial(${testimonial.id})">Delete</button>
                </div>
            `;
            
            testimonialsList.appendChild(testimonialItem);
        });
    }
    
    deleteTestimonial(id) {
        if (confirm('Are you sure you want to delete this testimonial?')) {
            let testimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
            testimonials = testimonials.filter(testimonial => testimonial.id !== id);
            localStorage.setItem('testimonials', JSON.stringify(testimonials));
            
            this.loadTestimonialsAdmin();
            const testimonialsManager = new TestimonialsManager();
        }
    }
    
    // Company Info Management
    updateCompanyInfo() {
        const about = document.getElementById('company-about').value;
        const phone = document.getElementById('company-phone').value;
        const email = document.getElementById('company-email').value;
        
        const companyInfo = {
            about,
            phone,
            email
        };
        
        localStorage.setItem('companyInfo', JSON.stringify(companyInfo));
        alert('Company information updated successfully!');
    }
    
    loadCompanyInfoAdmin() {
        const companyInfo = JSON.parse(localStorage.getItem('companyInfo') || '{}');
        
        if (companyInfo.about) {
            document.getElementById('company-about').value = companyInfo.about;
        }
        if (companyInfo.phone) {
            document.getElementById('company-phone').value = companyInfo.phone;
        }
        if (companyInfo.email) {
            document.getElementById('company-email').value = companyInfo.email;
        }
    }
    
    // Social Proof Management
    updateStats() {
        const totalBookings = document.getElementById('total-bookings-input').value;
        const activeTours = document.getElementById('active-tours-input').value;
        const satisfactionRate = document.getElementById('satisfaction-rate-input').value;
        
        const stats = {
            totalBookings: parseInt(totalBookings) || 0,
            activeTours: parseInt(activeTours) || 0,
            satisfactionRate: satisfactionRate || '0%'
        };
        
        localStorage.setItem('liveStats', JSON.stringify(stats));
        
        // Update frontend immediately
        const socialProofManager = new SocialProofManager();
        
        alert('Statistics updated successfully!');
    }
    
    addNotification() {
        const text = document.getElementById('notification-text').value;
        
        if (!text) {
            alert('Please enter notification text');
            return;
        }
        
        const notifications = JSON.parse(localStorage.getItem('socialProofNotifications') || '[]');
        notifications.push(text);
        localStorage.setItem('socialProofNotifications', JSON.stringify(notifications));
        
        document.getElementById('notification-text').value = '';
        this.loadNotificationsAdmin();
        
        // Update frontend
        const socialProofManager = new SocialProofManager();
    }
    
    loadSocialProofAdmin() {
        // Load current stats
        const stats = JSON.parse(localStorage.getItem('liveStats') || '{}');
        if (stats.totalBookings) {
            document.getElementById('total-bookings-input').value = stats.totalBookings;
        }
        if (stats.activeTours) {
            document.getElementById('active-tours-input').value = stats.activeTours;
        }
        if (stats.satisfactionRate) {
            document.getElementById('satisfaction-rate-input').value = stats.satisfactionRate;
        }
        
        this.loadNotificationsAdmin();
    }
    
    loadNotificationsAdmin() {
        const notifications = JSON.parse(localStorage.getItem('socialProofNotifications') || '[]');
        const notificationsList = document.getElementById('notifications-list');
        
        notificationsList.innerHTML = '';
        
        notifications.forEach((notification, index) => {
            const notificationItem = document.createElement('div');
            notificationItem.className = 'admin-list-item';
            
            notificationItem.innerHTML = `
                <div class="admin-list-item-content">
                    <p>${notification}</p>
                </div>
                <div class="admin-list-item-actions">
                    <button class="delete" onclick="adminPanel.deleteNotification(${index})">Delete</button>
                </div>
            `;
            
            notificationsList.appendChild(notificationItem);
        });
    }
    
    deleteNotification(index) {
        if (confirm('Are you sure you want to delete this notification?')) {
            let notifications = JSON.parse(localStorage.getItem('socialProofNotifications') || '[]');
            notifications.splice(index, 1);
            localStorage.setItem('socialProofNotifications', JSON.stringify(notifications));
            
            this.loadNotificationsAdmin();
            const socialProofManager = new SocialProofManager();
        }
    }
}

// Scroll Animations
class ScrollAnimationsManager {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
    }
    
    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-up');
                    observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);
        
        // Observe elements for animation
        const elementsToAnimate = document.querySelectorAll(
            '.service-card, .testimonial-item, .stat-item, .contact-item, .badge, .customer-photo, .live-stat'
        );
        
        elementsToAnimate.forEach(element => {
            observer.observe(element);
        });
    }
}

// Utility Functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Global Maps Callback
function initMap() {
    const mapsManager = new MapsManager();
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all managers
    const themeManager = new ThemeManager();
    const navigationManager = new NavigationManager();
    
    // Initialize with a slight delay to ensure DOM is fully ready
    setTimeout(() => {
        const galleryManager = new GalleryManager();
        const testimonialsManager = new TestimonialsManager();
        const servicesManager = new ServicesManager();
        const toursManager = new ToursManager();
        const socialProofManager = new SocialProofManager();
        const contactFormManager = new ContactFormManager();
        const scrollAnimationsManager = new ScrollAnimationsManager();
        
        // Initialize admin panel and make it globally accessible
        window.adminPanel = new AdminPanelManager();
        
        // Set up admin access handlers
        document.getElementById('admin-access').addEventListener('click', () => {
            window.adminPanel.showAdminPanel();
        });
        
        // Admin link in footer Quick Links
        document.getElementById('admin-link').addEventListener('click', (e) => {
            e.preventDefault();
            window.adminPanel.showAdminPanel();
        });
        
        // Initialize maps if Google Maps API is available
        if (typeof google === 'undefined') {
            // Fallback maps initialization
            setTimeout(() => {
                const mapsManager = new MapsManager();
            }, 1000);
        }
    }, 100);
    
    // Add glow effect to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.classList.add('glow-button');
    }
    
    // Performance optimization: Lazy load images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // Add loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
    
    console.log('Ak Travels & Tours website initialized successfully!');
});

// Service Worker Registration for Performance
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Error Handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});
// ===== WhatsApp Integration Override (Multi-number) =====
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const name = formData.get('name') || '';
            const email = formData.get('email') || '';
            const phone = formData.get('phone') || '';
            const service = formData.get('service') || '';
            const message = formData.get('message') || '';

            // WhatsApp numbers (international format without + or spaces)
            const whatsappNumbers = [
                "923153800777", // Pakistan
                "97412345678"   // Qatar (example)
            ];

            const whatsappMessage =
                `Hello, my name is ${name}.%0A` +
                `Email: ${email}%0A` +
                `Phone: ${phone}%0A` +
                `Service: ${service}%0A` +
                `Message: ${message}`;

            // Open WhatsApp chats for all numbers
            whatsappNumbers.forEach((number, index) => {
                setTimeout(() => {
                    const whatsappURL = `https://wa.me/${number}?text=${whatsappMessage}`;
                    window.open(whatsappURL, "_blank");
                }, index * 500); // slight delay between openings
            });
        }, { once: true });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const stats = [
        { el: document.getElementById("total-bookings"), min: 900, max: 1200 },
        { el: document.getElementById("active-tours"), min: 20, max: 50 },
        { el: document.getElementById("satisfaction-rate"), min: 90, max: 100, suffix: "%" }
    ];

    stats.forEach(stat => {
        let current = stat.min;
        let direction = 1; // 1 = up, -1 = down

        function animateStat() {
            const change = Math.floor(Math.random() * 3) * direction; // small random step
            current += change;

            if (current >= stat.max) direction = -1;
            if (current <= stat.min) direction = 1;

            stat.el.textContent = current + (stat.suffix || "");

            // speed: change interval for faster/slower dialing
            setTimeout(animateStat, 100); 
        }

        animateStat();
    });
});
// === Load GSAP and Plugins dynamically ===
(function loadGSAP(callback) {
    const scripts = [
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js",
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js",
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/MotionPathPlugin.min.js"
    ];
    let loaded = 0;
    scripts.forEach(src => {
        const s = document.createElement("script");
        s.src = src;
        s.onload = () => { loaded++; if (loaded === scripts.length) callback(); };
        document.head.appendChild(s);
    });
})(function initPlaneAnimation() {
    // === Create plane element ===
    const planeWrapper = document.createElement("div");
    planeWrapper.id = "plane-wrapper";
    planeWrapper.style.cssText = `
        position: fixed;
        top: 50%;
        left: 0;
        width: 120px; /* container bigger */
        height: 120px;
        z-index: 9999;
        pointer-events: none;
    `;

    const plane = document.createElement("img");
    plane.src = "images/paper-plane.png"; // <-- Make sure this path is correct
    plane.id = "plane";
    plane.alt = "Paper Plane";
    plane.style.cssText = `
        width: 80px; /* bigger plane */
        height: auto;
        transform-origin: center;
        filter: drop-shadow(0px 5px 8px rgba(0,0,0,0.5)); /* stronger shadow */
    `;

    planeWrapper.appendChild(plane);
    document.body.appendChild(planeWrapper);

    // === Register GSAP plugins ===
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

    // === Plane motion path & spin ===
    gsap.to(plane, {
        scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: true
        },
        motionPath: {
            path: [
                { x: 0, y: 0 },
                { x: window.innerWidth / 2, y: -200 },
                { x: window.innerWidth - 150, y: -400 }
            ],
            curviness: 1.5
        },
        rotation: 360,
        ease: "power1.inOut"
    });
});
// ===== Scroll Reveal, Card Hover & Parallax =====

// Fade + Slide Reveal on Scroll
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Parallax Background Scroll Effect
window.addEventListener('scroll', function() {
    document.querySelectorAll('.parallax').forEach(el => {
        let offset = window.pageYOffset;
        el.style.backgroundPositionY = (offset * 0.4) + "px";
    });
});
