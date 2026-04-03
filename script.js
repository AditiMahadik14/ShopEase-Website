// Toggle mobile menu
function toggleMenu() {
    document.querySelector('nav ul').classList.toggle('active');
}

// Add to Cart Alert
function addToCart(productName) {
    alert(productName + " has been added to your cart!");
}

// Login logic
function handleLogin(e) {
    e.preventDefault();
    alert("Login Successful! Redirecting to Home...");
    window.location.href = "index.html";
}

// Toggle between Login and Signup on the same page
function showRegister() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
}

function showLogin() {
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
}