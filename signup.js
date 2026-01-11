
const signupForm = document.getElementById('signupform');


signupForm.addEventListener('submit', function(event) {
    event.preventDefault(); 


    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rewritePassword = document.getElementById('rewritepassword').value;


    let isValid = true;
    let errorMessage = '';


    if (name === '') {
        isValid = false;
        errorMessage += 'Full Name is required.\n';
    }


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        isValid = false;
        errorMessage += 'Please enter a valid email address.\n';
    }


    if (password.length < 6) {
        isValid = false;
        errorMessage += 'Password must be at least 6 characters long.\n';
    }


    if (password !== rewritePassword) {
        isValid = false;
        errorMessage += 'Passwords do not match.\n';
    }

  
    if (isValid) {
        alert('Sign up successful! Welcome, ' + name + '!');
        
    
        signupForm.reset();
    } else {
        alert('Please correct the following errors:\n' + errorMessage);
    }
});