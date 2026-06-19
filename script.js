const passwordInput = document.getElementById('password');
const indicator = document.getElementById('indicator');
const statusText = document.getElementById('status-text');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerText = 'Hide';
        toggleBtn.style.backgroundColor = '#ffa6e1'; 
    } else {
        passwordInput.type = 'password';
        toggleBtn.innerText = 'Show';
        toggleBtn.style.backgroundColor = '#6219a5'; 
    }
});
passwordInput.addEventListener('input', () => {
    let val = passwordInput.value;
    toggleBtn.disabled = val.length === 0;
    let strength = 0;

    if (val.length >= 8)
        strength++;        
    if (/[A-Z]/.test(val)) 
        strength++;      
    if (/[a-z]/.test(val)) 
       strength++;        
    if (/[^A-Za-z0-9]/.test(val))
        strength++; 

    if (val.length === 0) {
        indicator.style.width = '0%';
        statusText.innerText = "Enter password...";
    } else if (strength <= 1) {
        indicator.style.width = '35%';
        indicator.style.backgroundColor = 'red';
        statusText.innerText = "Too weak";
    } else if (strength === 2) {
        indicator.style.width = '50%';
        indicator.style.backgroundColor = 'orange';
        statusText.innerText = "add a special character & capital & small letters";
    } else if (strength === 3) {
        indicator.style.width = '70%';
        indicator.style.backgroundColor = 'orange';
        statusText.innerText = "Almost there!";
    } else {
        indicator.style.width = '100%';
        indicator.style.backgroundColor = 'green';
        statusText.innerText = "Strong";
    }
});