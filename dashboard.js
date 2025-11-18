// ===== Owner Dashboard JavaScript =====

let currentUser = null;

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    currentUser = db.getCurrentUser();

    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    // Display user name
    document.getElementById('userNameDisplay').textContent = currentUser.name;

    // Load owner's properties
    loadOwnerProperties();
});

// Toggle dashboard tabs
function showDashboardTab(tab) {
    const listTab = document.getElementById('propertiesList');
    const addTab = document.getElementById('addPropertyForm');
    const tabs = document.querySelectorAll('.dashboard-tab');

    if (tab === 'list') {
        listTab.style.display = 'block';
        addTab.style.display = 'none';
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
        loadOwnerProperties();
    } else {
        listTab.style.display = 'none';
        addTab.style.display = 'block';
        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');
    }
}

// Load owner's properties
function loadOwnerProperties() {
    const properties = db.getPropertiesByOwner(currentUser.id);
    const grid = document.getElementById('ownerPropertiesGrid');
    const noProperties = document.getElementById('noProperties');

    if (properties.length === 0) {
        grid.style.display = 'none';
        noProperties.style.display = 'block';
        return;
    }

    grid.style.display = 'grid';
    noProperties.style.display = 'none';
    grid.innerHTML = '';

    properties.forEach(property => {
        const card = createOwnerPropertyCard(property);
        grid.appendChild(card);
    });
}

// Create property card for owner dashboard
function createOwnerPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';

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
            <div class="property-card-actions">
                <button class="btn-delete" onclick="deleteProperty('${property.id}')">Eliminar</button>
            </div>
        </div>
    `;

    return card;
}

// Handle add property form submission
function handleAddProperty(event) {
    event.preventDefault();

    const formError = document.getElementById('formError');
    const formSuccess = document.getElementById('formSuccess');

    formError.textContent = '';
    formSuccess.style.display = 'none';

    // Get form values
    const title = document.getElementById('propertyTitle').value;
    const type = document.getElementById('propertyType').value;
    const transaction = document.getElementById('propertyTransaction').value;
    const price = parseFloat(document.getElementById('propertyPrice').value);
    const area = parseFloat(document.getElementById('propertyArea').value);
    const bedrooms = parseInt(document.getElementById('propertyBedrooms').value);
    const bathrooms = parseInt(document.getElementById('propertyBathrooms').value);
    const parking = parseInt(document.getElementById('propertyParking').value) || 0;
    const location = document.getElementById('propertyLocation').value;
    const lat = parseFloat(document.getElementById('propertyLat').value) || null;
    const lng = parseFloat(document.getElementById('propertyLng').value) || null;
    const description = document.getElementById('propertyDescription').value;
    const imagesInput = document.getElementById('propertyImages').value;
    const featuresInput = document.getElementById('propertyFeatures').value;

    // Validate required fields
    if (!title || !type || !transaction || !price || !area || !location || !description) {
        formError.textContent = 'Por favor completa todos los campos obligatorios (*)';
        return false;
    }

    // Process images
    let images = [];
    if (imagesInput.trim()) {
        images = imagesInput.split(',').map(url => url.trim()).filter(url => url);
    }

    // Use default image if no images provided
    if (images.length === 0) {
        images = ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800'];
    }

    // Process features
    let features = [];
    if (featuresInput.trim()) {
        features = featuresInput.split(',').map(f => f.trim()).filter(f => f);
    }

    // Create property object
    const propertyData = {
        title,
        type,
        transaction,
        price,
        area,
        bedrooms,
        bathrooms,
        parking,
        location,
        lat,
        lng,
        description,
        images,
        features
    };

    // Save property
    const result = db.createProperty(propertyData, currentUser);

    if (result.success) {
        formSuccess.style.display = 'block';
        document.getElementById('propertyForm').reset();

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Switch to properties list after 2 seconds
        setTimeout(() => {
            showDashboardTab('list');
            formSuccess.style.display = 'none';
        }, 2000);
    } else {
        formError.textContent = 'Error al publicar la propiedad. Inténtalo de nuevo.';
    }

    return false;
}

// Delete property
function deleteProperty(propertyId) {
    if (!confirm('¿Estás seguro de que deseas eliminar esta propiedad?')) {
        return;
    }

    const result = db.deleteProperty(propertyId);

    if (result.success) {
        loadOwnerProperties();
    } else {
        alert('Error al eliminar la propiedad');
    }
}

// Logout
function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        db.logout();
        window.location.href = 'index.html';
    }
}

// Utility functions
function formatPrice(price) {
    return new Intl.NumberFormat('en-US').format(price);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
