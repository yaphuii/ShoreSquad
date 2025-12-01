/**
 * ShoreSquad - Beach Cleanup Coordination App
 * Performance-optimized JavaScript with modern features
 */

// ============================================
// Configuration & Constants
// ============================================

const CONFIG = {
    API_BASE: 'https://api.openweathermap.org/data/2.5',
    WEATHER_API_KEY: 'YOUR_API_KEY_HERE', // Replace with actual API key
    MAP_CENTER: [51.505, -0.09], // Default center (can be updated with geolocation)
    MAP_ZOOM: 13,
    CACHE_DURATION: 3600000, // 1 hour in milliseconds
    DEBOUNCE_DELAY: 300,
    THROTTLE_DELAY: 500
};

// Sample cleanup events data (in production, fetch from API)
const SAMPLE_EVENTS = [
    {
        id: 1,
        title: 'Sunset Beach Cleanup',
        location: 'Sunset Beach',
        date: '2025-12-05',
        time: '14:00',
        participants: 12,
        trashEstimate: 50,
        lat: 51.51,
        lng: -0.11
    },
    {
        id: 2,
        title: 'Marina Beach Restoration',
        location: 'Marina Beach',
        date: '2025-12-06',
        time: '09:00',
        participants: 8,
        trashEstimate: 35,
        lat: 51.50,
        lng: -0.09
    },
    {
        id: 3,
        title: 'Coastal Cleanup Drive',
        location: 'Northern Coast',
        date: '2025-12-07',
        time: '10:00',
        participants: 25,
        trashEstimate: 100,
        lat: 51.52,
        lng: -0.10
    }
];

// Sample crew members
const SAMPLE_CREWS = [
    { id: 1, name: 'Alex', role: 'Crew Lead', cleanups: 12, trashCollected: 450 },
    { id: 2, name: 'Jordan', role: 'Member', cleanups: 8, trashCollected: 280 },
    { id: 3, name: 'Casey', role: 'Member', cleanups: 5, trashCollected: 150 }
];

// ============================================
// Utility Functions
// ============================================

/**
 * Debounce function - prevents rapid function calls
 * Ideal for search input, resize events
 */
function debounce(func, delay = CONFIG.DEBOUNCE_DELAY) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

/**
 * Throttle function - limits function calls frequency
 * Ideal for scroll events, real-time updates
 */
function throttle(func, delay = CONFIG.THROTTLE_DELAY) {
    let lastCall = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastCall >= delay) {
            func(...args);
            lastCall = now;
        }
    };
}

/**
 * Cache management with TTL (Time To Live)
 */
const CacheManager = {
    set(key, value, ttl = CONFIG.CACHE_DURATION) {
        const item = {
            value,
            expiry: Date.now() + ttl
        };
        localStorage.setItem(key, JSON.stringify(item));
    },

    get(key) {
        const item = localStorage.getItem(key);
        if (!item) return null;

        const { value, expiry } = JSON.parse(item);
        if (Date.now() > expiry) {
            localStorage.removeItem(key);
            return null;
        }
        return value;
    },

    remove(key) {
        localStorage.removeItem(key);
    }
};

/**
 * Format date for display
 */
function formatDate(dateString) {
    const options = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString + 'T00:00').toLocaleDateString('en-US', options);
}

/**
 * Lazy load images
 */
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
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

        document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
    }
}

// ============================================
// Map Management
// ============================================

class MapManager {
    constructor() {
        this.map = null;
        this.markers = [];
        this.currentEvents = SAMPLE_EVENTS;
    }

    /**
     * Initialize Leaflet map
     */
    init(elementId = 'map') {
        this.map = L.map(elementId).setView(CONFIG.MAP_CENTER, CONFIG.MAP_ZOOM);

        // Add tile layer from OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(this.map);

        this.renderMarkers();
    }

    /**
     * Render all markers on map
     */
    renderMarkers() {
        // Clear existing markers
        this.markers.forEach(marker => this.map.removeLayer(marker));
        this.markers = [];

        // Add new markers
        this.currentEvents.forEach(event => {
            const marker = L.marker([event.lat, event.lng])
                .bindPopup(`
                    <strong>${event.title}</strong><br>
                    ${event.location}<br>
                    ${formatDate(event.date)}<br>
                    <button class="btn btn-primary" onclick="app.joinEvent(${event.id})">Join Event</button>
                `)
                .addTo(this.map);
            this.markers.push(marker);
        });
    }

    /**
     * Filter events and update map
     */
    filterEvents(filterType) {
        const today = new Date();
        
        this.currentEvents = SAMPLE_EVENTS.filter(event => {
            const eventDate = new Date(event.date);
            
            switch (filterType) {
                case 'today':
                    return eventDate.toDateString() === today.toDateString();
                case 'this-week':
                    const weekLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
                    return eventDate >= today && eventDate <= weekLater;
                case 'this-month':
                    return eventDate.getMonth() === today.getMonth();
                default:
                    return true;
            }
        });

        this.renderMarkers();
        this.updateEventsList();
    }

    /**
     * Search events by location
     */
    searchByLocation(query) {
        if (!query.trim()) {
            this.currentEvents = SAMPLE_EVENTS;
        } else {
            this.currentEvents = SAMPLE_EVENTS.filter(event =>
                event.location.toLowerCase().includes(query.toLowerCase()) ||
                event.title.toLowerCase().includes(query.toLowerCase())
            );
        }

        this.renderMarkers();
        this.updateEventsList();
    }

    /**
     * Update the events list UI
     */
    updateEventsList() {
        const eventsList = document.getElementById('events-list');
        
        if (this.currentEvents.length === 0) {
            eventsList.innerHTML = '<p class="text-center">No cleanup events found. Check back soon!</p>';
            return;
        }

        eventsList.innerHTML = this.currentEvents.map(event => `
            <div class="event-card" role="article">
                <div class="event-date">${formatDate(event.date)}</div>
                <h3 class="event-title">${event.title}</h3>
                <div class="event-location">📍 ${event.location}</div>
                <div class="event-participants">👥 ${event.participants} participants • ~${event.trashEstimate}kg trash</div>
                <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" onclick="app.joinEvent(${event.id})">
                    Join Event
                </button>
            </div>
        `).join('');
    }
}

// ============================================
// Weather Management
// ============================================

class WeatherManager {
    constructor() {
        this.currentWeather = null;
        this.forecast = null;
    }

    /**
     * Fetch weather data
     */
    async fetchWeather(lat, lon) {
        try {
            // Check cache first
            const cacheKey = `weather_${lat}_${lon}`;
            const cached = CacheManager.get(cacheKey);
            if (cached) {
                this.currentWeather = cached;
                this.renderWeather();
                return;
            }

            // Fetch from API
            const response = await fetch(
                `${CONFIG.API_BASE}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${CONFIG.WEATHER_API_KEY}`
            );
            
            if (!response.ok) throw new Error('Weather data unavailable');
            
            const data = await response.json();
            this.currentWeather = data;
            
            // Cache the result
            CacheManager.set(cacheKey, data);
            this.renderWeather();
        } catch (error) {
            console.error('Error fetching weather:', error);
            this.renderWeatherError();
        }
    }

    /**
     * Render weather widget
     */
    renderWeather() {
        const widget = document.getElementById('weather-widget');
        
        if (!this.currentWeather) {
            widget.innerHTML = '<p>Unable to load weather data. Please try again.</p>';
            return;
        }

        const { main, weather, wind } = this.currentWeather;
        widget.innerHTML = `
            <div class="weather-temp">${Math.round(main.temp)}°C</div>
            <div class="weather-description">${weather[0].main}</div>
            <div class="weather-details">
                <div>💧 Humidity: ${main.humidity}%</div>
                <div>💨 Wind: ${Math.round(wind.speed)} m/s</div>
            </div>
            <div style="margin-top: 1rem; font-size: 0.9rem;">Great day for cleanup! ✨</div>
        `;
    }

    /**
     * Render error state
     */
    renderWeatherError() {
        const widget = document.getElementById('weather-widget');
        widget.innerHTML = `
            <p>🌊 Ready for a beach day?</p>
            <p style="font-size: 0.9rem; margin-top: 1rem;">Enable location services to see real-time weather</p>
        `;
    }

    /**
     * Render forecast
     */
    renderForecast() {
        const forecast = document.getElementById('weather-forecast');
        const days = ['Tomorrow', 'Day 3', 'Day 4'];
        
        forecast.innerHTML = days.map((day, i) => `
            <div class="forecast-card">
                <div class="forecast-day">${day}</div>
                <div class="forecast-temp">${Math.round(15 + Math.random() * 10)}°C</div>
                <div style="font-size: 1.5rem;">🌤️</div>
            </div>
        `).join('');
    }
}

// ============================================
// Crew Management
// ============================================

class CrewManager {
    constructor() {
        this.crews = this.loadCrews();
    }

    /**
     * Load crews from localStorage
     */
    loadCrews() {
        const cached = CacheManager.get('crews');
        return cached || SAMPLE_CREWS;
    }

    /**
     * Save crews to localStorage
     */
    saveCrews() {
        CacheManager.set('crews', this.crews);
    }

    /**
     * Render crew members
     */
    renderCrewList() {
        const crewList = document.getElementById('crew-list');
        crewList.innerHTML = this.crews.map(member => `
            <div class="crew-card" role="article">
                <div class="crew-avatar">${member.name.charAt(0)}</div>
                <div class="crew-name">${member.name}</div>
                <div class="crew-role">${member.role}</div>
                <div class="crew-stats">
                    <div class="crew-stat">
                        <div class="crew-stat-number">${member.cleanups}</div>
                        <div class="crew-stat-label">Cleanups</div>
                    </div>
                    <div class="crew-stat">
                        <div class="crew-stat-number">${member.trashCollected}</div>
                        <div class="crew-stat-label">kg Trash</div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    /**
     * Add new crew member
     */
    addMember(name, role = 'Member') {
        const newMember = {
            id: this.crews.length + 1,
            name,
            role,
            cleanups: 0,
            trashCollected: 0
        };
        this.crews.push(newMember);
        this.saveCrews();
        this.renderCrewList();
    }
}

// ============================================
// Main App Controller
// ============================================

class ShoreSquadApp {
    constructor() {
        this.mapManager = new MapManager();
        this.weatherManager = new WeatherManager();
        this.crewManager = new CrewManager();
        this.userLocation = null;
    }

    /**
     * Initialize the entire app
     */
    init() {
        this.setupEventListeners();
        this.mapManager.init();
        this.crewManager.renderCrewList();
        this.weatherManager.renderForecast();
        this.getUserLocation();
        this.setupServiceWorker();
        initLazyLoading();
    }

    /**
     * Setup event listeners with proper delegation
     */
    setupEventListeners() {
        // Navigation
        const hamburger = document.getElementById('hamburger-menu');
        hamburger?.addEventListener('click', () => this.toggleMobileMenu());

        // Map controls
        const searchInput = document.getElementById('location-search');
        if (searchInput) {
            searchInput.addEventListener('input', debounce((e) => {
                this.mapManager.searchByLocation(e.target.value);
            }));
        }

        const filterSelect = document.getElementById('event-filter');
        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                this.mapManager.filterEvents(e.target.value);
            });
        }

        // Buttons
        document.getElementById('start-cleanup-btn')?.addEventListener('click', () => {
            document.getElementById('cleanup-map').scrollIntoView({ behavior: 'smooth' });
        });

        document.getElementById('create-crew-btn')?.addEventListener('click', () => {
            this.openCrewModal();
        });

        document.getElementById('create-new-crew-btn')?.addEventListener('click', () => {
            this.openCrewModal();
        });

        // Crew form
        const crewForm = document.getElementById('crew-form');
        if (crewForm) {
            crewForm.addEventListener('submit', (e) => this.handleCrewFormSubmit(e));
        }

        // Smooth scroll for nav links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    this.updateNavLinks(link.getAttribute('href'));
                }
            });
        });
    }

    /**
     * Toggle mobile navigation menu
     */
    toggleMobileMenu() {
        const nav = document.querySelector('.navbar-nav');
        const hamburger = document.getElementById('hamburger-menu');
        nav?.classList.toggle('active');
        hamburger?.setAttribute('aria-expanded', nav?.classList.contains('active') ? 'true' : 'false');
    }

    /**
     * Update active nav link
     */
    updateNavLinks(sectionId) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === sectionId) {
                link.classList.add('active');
            }
        });
    }

    /**
     * Get user geolocation
     */
    getUserLocation() {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    this.userLocation = { latitude, longitude };
                    
                    // Update map to user location
                    this.mapManager.map.setView([latitude, longitude], CONFIG.MAP_ZOOM);
                    
                    // Fetch weather for user location
                    this.weatherManager.fetchWeather(latitude, longitude);
                },
                (error) => {
                    console.log('Geolocation permission denied:', error);
                    // Fallback: use default location and show sample weather
                    this.weatherManager.renderForecast();
                }
            );
        }
    }

    /**
     * Join an event
     */
    joinEvent(eventId) {
        const event = SAMPLE_EVENTS.find(e => e.id === eventId);
        if (event) {
            alert(`🎉 Great! You've joined "${event.title}"\n\nDate: ${event.date}\nLocation: ${event.location}`);
            event.participants += 1;
        }
    }

    /**
     * Open crew creation modal
     */
    openCrewModal() {
        const modal = document.getElementById('crew-modal');
        if (modal) {
            modal.showModal();
        }
    }

    /**
     * Handle crew form submission
     */
    handleCrewFormSubmit(e) {
        e.preventDefault();
        const name = document.getElementById('crew-name').value;
        const description = document.getElementById('crew-description').value;
        
        if (name.trim()) {
            this.crewManager.addMember(name, description || 'Founder');
            document.getElementById('crew-form').reset();
            document.getElementById('crew-modal').close();
        }
    }

    /**
     * Setup Service Worker for PWA functionality
     */
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('sw.js').catch(err => {
                console.log('Service Worker registration failed:', err);
            });
        }
    }
}

// ============================================
// Performance Optimization
// ============================================

/**
 * Preload critical resources
 */
function preloadCriticalResources() {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
    document.head.appendChild(link);
}

/**
 * Debounce scroll events for better performance
 */
function optimizeScrollPerformance() {
    let ticking = false;
    window.addEventListener('scroll', throttle(() => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Perform scroll-based calculations here
                ticking = false;
            });
            ticking = true;
        }
    }, CONFIG.THROTTLE_DELAY));
}

// ============================================
// App Initialization
// ============================================

// Initialize app when DOM is ready
const app = new ShoreSquadApp();

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        app.init();
        preloadCriticalResources();
        optimizeScrollPerformance();
    });
} else {
    app.init();
    preloadCriticalResources();
    optimizeScrollPerformance();
}

// Handle errors gracefully
window.addEventListener('error', (event) => {
    console.error('Application error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});
