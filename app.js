// Local Database Simulation
const accountDatabase = [];

// Form Element Selectors
const loginUi = document.getElementById('login-box');
const signupUi = document.getElementById('register-box');
const loginForm = document.getElementById('auth-login-form');
const signupForm = document.getElementById('auth-signup-form');

// Toggle Layouts
document.getElementById('go-to-signup').addEventListener('click', () => {
    loginUi.style.display = 'none';
    signupUi.style.display = 'block';
});

// Handle Account Creation
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newUser = {
        name: document.getElementById('reg-name').value,
        email: document.getElementById('reg-email').value,
        pass: document.getElementById('reg-pass').value
    };

    if(newUser.name && newUser.email && newUser.pass) {
        accountDatabase.push(newUser);
        alert("Account Registered! Please log in.");
        signupUi.style.display = 'none';
        loginUi.style.display = 'block';
    } else {
        document.getElementById('reg-error-output').innerText = "All fields are mandatory.";
    }
});

// Handle Login Authentication
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputMail = document.getElementById('user-mail').value;
    const inputPass = document.getElementById('user-pass').value;

    // Validation Logic
    const activeUser = accountDatabase.find(user => user.email === inputMail && user.pass === inputPass);

    if (activeUser) {
        alert(`Welcome back, ${activeUser.name}!`);
        window.location.href = "facebook.html"; 
    } else if (inputMail === "admin@test.com" && inputPass === "1234") {
        alert("Admin Login Success!");
        window.location.href = "home.html";
    } else {
        document.getElementById('auth-error-output').innerText = "Credentials do not match.";
    }
});

// Social Login Placeholder
document.getElementById('fb-trigger').onclick = () => alert("Social integration coming soon.");