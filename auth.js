// ===== AIESEC Authentication System JavaScript =====

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    const currentUser = db.getCurrentUser();
    if (currentUser) {
        // Redirect to home page
        window.location.href = 'index.html#causes';
    }
});

// Toggle between login and register forms
function showTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.auth-tab');

    if (tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
        tabs[0].style.background = 'var(--white)';
        tabs[0].style.color = 'var(--dark-blue)';
        tabs[0].style.borderBottom = '3px solid var(--primary-gold)';
        tabs[1].style.background = 'var(--off-white)';
        tabs[1].style.color = 'var(--medium-gray)';
        tabs[1].style.borderBottom = 'none';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');
        tabs[1].style.background = 'var(--white)';
        tabs[1].style.color = 'var(--dark-blue)';
        tabs[1].style.borderBottom = '3px solid var(--primary-gold)';
        tabs[0].style.background = 'var(--off-white)';
        tabs[0].style.color = 'var(--medium-gray)';
        tabs[0].style.borderBottom = 'none';
    }

    // Clear error messages
    const loginError = document.getElementById('loginError');
    const registerError = document.getElementById('registerError');
    if (loginError) {
        loginError.textContent = '';
        loginError.style.display = 'none';
    }
    if (registerError) {
        registerError.textContent = '';
        registerError.style.display = 'none';
    }
}

// Handle login
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');

    errorDiv.textContent = '';
    errorDiv.style.display = 'none';

    const result = db.authenticateVolunteer(email, password);

    if (result.success) {
        // Show success message
        alert('¡Inicio de sesión exitoso! Bienvenido de vuelta.');
        // Redirect to home
        window.location.href = 'index.html#causes';
    } else {
        errorDiv.textContent = result.message;
        errorDiv.style.display = 'block';
    }

    return false;
}

// Handle registration
function handleRegister(event) {
    event.preventDefault();

    const firstName = document.getElementById('registerFirstName').value;
    const lastName = document.getElementById('registerLastName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const country = document.getElementById('registerCountry').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const errorDiv = document.getElementById('registerError');

    errorDiv.textContent = '';
    errorDiv.style.display = 'none';

    // Validate passwords match
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Las contraseñas no coinciden';
        errorDiv.style.display = 'block';
        return false;
    }

    // Validate password length
    if (password.length < 6) {
        errorDiv.textContent = 'La contraseña debe tener al menos 6 caracteres';
        errorDiv.style.display = 'block';
        return false;
    }

    // Create volunteer
    const result = db.registerVolunteer({
        firstName,
        lastName,
        email,
        phone,
        country,
        password,
        interests: ['general'],
        newsletter: true,
        terms: true
    });

    if (result.success) {
        // Show success message
        alert('¡Registro exitoso! Bienvenido a AIESEC.');
        // Redirect to home
        window.location.href = 'index.html#causes';
    } else {
        errorDiv.textContent = result.message;
        errorDiv.style.display = 'block';
    }

    return false;
}
