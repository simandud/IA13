// ===== Main Application JavaScript =====

let map;
let markers = [];
let currentFilters = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProperties();
    initMap();
});

// Initialize the map
function initMap() {
    // Center on Mexico City
    map = L.map('map').setView([19.4326, -99.1332], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);

    // Add markers for all properties
    addPropertyMarkers();
}

// Add property markers to the map
function addPropertyMarkers() {
    // Clear existing markers
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];

    const properties = db.searchProperties(currentFilters);

    properties.forEach(property => {
        if (property.lat && property.lng) {
            const marker = L.marker([property.lat, property.lng])
                .addTo(map)
                .bindPopup(`
                    <div style="min-width: 200px;">
                        <img src="${property.images[0]}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;">
                        <h4 style="margin: 0 0 5px 0; font-size: 14px;">${property.title}</h4>
                        <p style="margin: 0; color: #2c5f7c; font-weight: bold; font-size: 16px;">$${formatPrice(property.price)}</p>
                        <p style="margin: 5px 0; font-size: 12px; color: #718096;">${property.location}</p>
                        <a href="property-details.html?id=${property.id}" style="display: inline-block; margin-top: 8px; padding: 5px 12px; background: #2c5f7c; color: white; text-decoration: none; border-radius: 5px; font-size: 12px;">Ver Detalles</a>
                    </div>
                `);

            marker.on('click', function() {
                map.setView([property.lat, property.lng], 13);
            });

            markers.push(marker);
        }
    });
}

// Load and display properties
function loadProperties() {
    const properties = db.searchProperties(currentFilters);
    const grid = document.getElementById('propertiesGrid');
    const noResults = document.getElementById('noResults');

    if (properties.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    grid.style.display = 'grid';
    noResults.style.display = 'none';
    grid.innerHTML = '';

    properties.forEach(property => {
        const card = createPropertyCard(property);
        grid.appendChild(card);
    });
}

// Create property card element
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.onclick = () => window.location.href = `property-details.html?id=${property.id}`;

    const transactionLabel = property.transaction === 'venta' ? 'Venta' : 'Alquiler';
    const priceLabel = property.transaction === 'venta' ? '' : '/mes';

    card.innerHTML = `
        <img src="${property.images[0]}" alt="${property.title}" class="property-image">
        <div class="property-content">
            <span class="property-type-badge">${capitalizeFirst(property.type)} - ${transactionLabel}</span>
            <div class="property-price">$${formatPrice(property.price)}${priceLabel}</div>
            <h3 class="property-title">${property.title}</h3>
            <p class="property-location">📍 ${property.location}</p>
            <div class="property-features">
                ${property.bedrooms > 0 ? `<span class="feature">🛏️ ${property.bedrooms} hab.</span>` : ''}
                ${property.bathrooms > 0 ? `<span class="feature">🚿 ${property.bathrooms} baños</span>` : ''}
                <span class="feature">📐 ${property.area}m²</span>
            </div>
        </div>
    `;

    return card;
}

// Apply search filters
function applyFilters() {
    currentFilters = {
        location: document.getElementById('searchLocation').value,
        type: document.getElementById('filterType').value,
        transaction: document.getElementById('filterTransaction').value,
        minPrice: document.getElementById('filterMinPrice').value,
        maxPrice: document.getElementById('filterMaxPrice').value
    };

    loadProperties();
    addPropertyMarkers();

    // Scroll to properties section
    document.getElementById('propiedades').scrollIntoView({ behavior: 'smooth' });
}

// Add enter key support for search
document.addEventListener('DOMContentLoaded', function() {
    const searchInputs = ['searchLocation', 'filterMinPrice', 'filterMaxPrice'];
    searchInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    applyFilters();
                }
            });
        }
    });
});

// Utility function to format price
function formatPrice(price) {
    return new Intl.NumberFormat('en-US').format(price);
}

// Utility function to capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
