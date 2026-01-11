
const form = document.querySelector('form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.querySelector('input[value="Log In"]');
const signupBtn = document.querySelector('input[value="Sign Up"]');
loginBtn.addEventListener('click', handleLogin);
signupBtn.addEventListener('click', handleSignup);


function handleLogin(event) {
    event.preventDefault(); 

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === '' || password === '') {
        alert('Please fill in both username and password.');
        return;
    }

    if (username === 'admin' && password === 'password') {
        alert('Login successful! Redirecting to dashboard...');

    } else {
        alert('Invalid username or password.');
    }
}


function handleSignup(event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === '' || password === '') {
        alert('Please fill in both username and password.');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long.');
        return;
    }


    alert('Sign up successful! You can now log in.');

    usernameInput.value = '';
    passwordInput.value = '';
}

