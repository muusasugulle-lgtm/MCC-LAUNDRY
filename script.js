document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // PRICES CONFIG
    // ----------------------------------------------------
    const PRICES = {
        'Dry Cleaning': 5,
        'Wash & Laundry': 2,
        'Curtain Laundry': 8,
        'Suits Cleaning': 7
    };

    // ----------------------------------------------------
    // ELEMENTS
    // ----------------------------------------------------
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Order Form
    const serviceSelect = document.getElementById('service-type');
    const quantityInput = document.getElementById('quantity');
    const sendOrderBtn = document.getElementById('send-order-btn');
    const customerNameInput = document.getElementById('customer-name');

    // ----------------------------------------------------
    // MOBILE MENU
    // ----------------------------------------------------
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // ----------------------------------------------------
    // WHATSAPP SENDER (Minimalist - No visible calc)
    // ----------------------------------------------------
    if (sendOrderBtn) {
        sendOrderBtn.addEventListener('click', (e) => {
            e.preventDefault();

            const name = customerNameInput.value.trim();
            const service = serviceSelect.value;
            const quantity = parseInt(quantityInput.value) || 0;

            // Validation
            if (!name) {
                alert('Please enter your name.');
                customerNameInput.focus();
                return;
            }
            if (quantity <= 0) {
                alert('Please enter a valid quantity.');
                return;
            }

            // Internal Calculation for Message
            const pricePerItem = PRICES[service] || 0;
            const total = pricePerItem * quantity;

            // Construct Message
            const message = `Hello MCC Laundry,\n\nName: ${name}\nService: ${service}\nItems: ${quantity}\nEstimated Total: $${total}\n\nI would like to place this order.`;

            const whatsappNumber = "252907633646";
            const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            window.open(url, '_blank');
        });
    }

    // ----------------------------------------------------
    // SMOOTH SCROLL
    // ----------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove('active');
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
    // ----------------------------------------------------
    // LOGIN LOGIC
    // ----------------------------------------------------
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // HARDCODED CREDENTIALS (Client-side)
            if (email === 'muusa@gmail.com' && password === '12345@12') {
                localStorage.setItem('mcc_isLoggedIn', 'true');
                window.location.href = 'index.html';
            } else {
                loginError.style.display = 'block';
            }
        });
    }

    // Logout Button Logic (if exists)
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('mcc_isLoggedIn');
            window.location.href = 'login.html';
        });
    }
});

// Global Protection Check (for index.html)
function checkLogin() {
    if (localStorage.getItem('mcc_isLoggedIn') !== 'true') {
        window.location.href = 'login.html';
    }
}
