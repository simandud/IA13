// ===== Property Details Page JavaScript =====

let currentProperty = null;

document.addEventListener('DOMContentLoaded', function() {
    loadPropertyDetails();
});

function loadPropertyDetails() {
    // Get property ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id');

    if (!propertyId) {
        window.location.href = 'index.html';
        return;
    }

    currentProperty = db.getPropertyById(propertyId);

    if (!currentProperty) {
        alert('Propiedad no encontrada');
        window.location.href = 'index.html';
        return;
    }

    displayPropertyDetails();
    initCalculator();
}

function displayPropertyDetails() {
    const container = document.getElementById('propertyDetails');

    const transactionLabel = currentProperty.transaction === 'venta' ? 'Venta' : 'Alquiler';
    const priceLabel = currentProperty.transaction === 'venta' ? '' : '/mes';

    // Create gallery
    let galleryHTML = '<div class="property-gallery">';
    currentProperty.images.forEach((img, index) => {
        const className = index === 0 ? 'gallery-main' : '';
        galleryHTML += `
            <div class="${className}">
                <img src="${img}" alt="${currentProperty.title}" class="gallery-image" onclick="openImageModal('${img}')">
            </div>
        `;
    });
    galleryHTML += '</div>';

    // Create features list
    let featuresHTML = '<div class="property-features-list">';
    currentProperty.features.forEach(feature => {
        featuresHTML += `<div class="feature-item">${feature}</div>`;
    });
    featuresHTML += '</div>';

    container.innerHTML = `
        ${galleryHTML}

        <div class="property-info">
            <div class="info-main">
                <span class="property-type-badge">${capitalizeFirst(currentProperty.type)} - ${transactionLabel}</span>
                <h1>${currentProperty.title}</h1>
                <p class="property-location">📍 ${currentProperty.location}</p>
                <div class="price">$${formatPrice(currentProperty.price)}${priceLabel}</div>

                <div class="property-specs">
                    ${currentProperty.bedrooms > 0 ? `
                    <div class="spec-item">
                        <div class="spec-value">${currentProperty.bedrooms}</div>
                        <div class="spec-label">Habitaciones</div>
                    </div>` : ''}
                    ${currentProperty.bathrooms > 0 ? `
                    <div class="spec-item">
                        <div class="spec-value">${currentProperty.bathrooms}</div>
                        <div class="spec-label">Baños</div>
                    </div>` : ''}
                    <div class="spec-item">
                        <div class="spec-value">${currentProperty.area}</div>
                        <div class="spec-label">m² Área</div>
                    </div>
                    ${currentProperty.parking > 0 ? `
                    <div class="spec-item">
                        <div class="spec-value">${currentProperty.parking}</div>
                        <div class="spec-label">Estacionamiento</div>
                    </div>` : ''}
                </div>

                <h3>Descripción</h3>
                <p class="property-description">${currentProperty.description}</p>

                <h3>Características</h3>
                ${featuresHTML}
            </div>

            <div class="contact-sidebar">
                <div class="owner-info">
                    <div class="owner-avatar">${currentProperty.ownerName.charAt(0).toUpperCase()}</div>
                    <h4>${currentProperty.ownerName}</h4>
                </div>
                <div class="contact-info">
                    <p><strong>📧 Email:</strong><br>${currentProperty.ownerEmail}</p>
                    <p><strong>📱 Teléfono:</strong><br>${currentProperty.ownerPhone}</p>
                </div>
            </div>
        </div>
    `;

    // Set default value for calculator if it's a sale
    if (currentProperty.transaction === 'venta') {
        setTimeout(() => {
            const loanAmountInput = document.getElementById('loanAmount');
            if (loanAmountInput) {
                loanAmountInput.value = currentProperty.price;
            }
        }, 100);
    }
}

function initCalculator() {
    // Auto-fill property price if it's for sale
    if (currentProperty && currentProperty.transaction === 'venta') {
        const loanAmountInput = document.getElementById('loanAmount');
        if (loanAmountInput) {
            loanAmountInput.value = currentProperty.price;
        }
    }
}

function calculateMortgage() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const downPaymentPercent = parseFloat(document.getElementById('downPayment').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);
    const loanTerm = parseFloat(document.getElementById('loanTerm').value);

    if (!loanAmount || !downPaymentPercent || !interestRate || !loanTerm) {
        alert('Por favor completa todos los campos');
        return;
    }

    const downPayment = loanAmount * (downPaymentPercent / 100);
    const principal = loanAmount - downPayment;
    const monthlyRate = (interestRate / 100) / 12;
    const numberOfPayments = loanTerm * 12;

    // Calculate monthly payment using mortgage formula
    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
                          (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const totalPayment = monthlyPayment * numberOfPayments;

    // Display results
    document.getElementById('monthlyPayment').textContent = '$' + formatPrice(monthlyPayment.toFixed(2));
    document.getElementById('loanAmountResult').textContent = '$' + formatPrice(principal.toFixed(2));
    document.getElementById('downPaymentResult').textContent = '$' + formatPrice(downPayment.toFixed(2));
    document.getElementById('totalPayment').textContent = '$' + formatPrice(totalPayment.toFixed(2));
}

// Contact form submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const phone = document.getElementById('contactPhone').value;
            const message = document.getElementById('contactMessage').value;

            // In a real application, this would send an email or save to database
            console.log('Contact request:', { name, email, phone, message, property: currentProperty });

            // Show success message
            contactForm.style.display = 'none';
            document.getElementById('contactSuccess').style.display = 'block';

            // Reset form after 3 seconds
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                document.getElementById('contactSuccess').style.display = 'none';
            }, 3000);
        });
    }
});

// Open image modal (simple version)
function openImageModal(imgSrc) {
    window.open(imgSrc, '_blank');
}

// Utility functions
function formatPrice(price) {
    return new Intl.NumberFormat('en-US').format(price);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
