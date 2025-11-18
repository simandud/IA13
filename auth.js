// ===== Authentication System JavaScript =====

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    const currentUser = db.getCurrentUser();
    if (currentUser) {
        window.location.href = 'owner-dashboard.html';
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
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');
    }

    // Clear error messages
    document.getElementById('loginError').textContent = '';
    document.getElementById('registerError').textContent = '';
}

// Handle login
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');

    errorDiv.textContent = '';

    const result = db.authenticateUser(email, password);

    if (result.success) {
        // Redirect to dashboard
        window.location.href = 'owner-dashboard.html';
    } else {
        errorDiv.textContent = result.message;
    }

    return false;
}

// Handle registration
function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const errorDiv = document.getElementById('registerError');

    errorDiv.textContent = '';

    // Validate passwords match
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Las contraseñas no coinciden';
        return false;
    }

    // Validate password length
    if (password.length < 6) {
        errorDiv.textContent = 'La contraseña debe tener al menos 6 caracteres';
        return false;
    }

    // Create user
    const result = db.createUser({
        name,
        email,
        phone,
        password
    });

    if (result.success) {
        // Auto-login
        db.authenticateUser(email, password);
        // Redirect to dashboard
        window.location.href = 'owner-dashboard.html';
    } else {
        errorDiv.textContent = result.message;
    }

    return false;
}
