
let validated = false;

const emailInput = document.getElementById('email');
const fullName = document.getElementById('fullName');
const passwordInput = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

const phoneNumber = document.getElementById('phoneNumber');
const userNameInput = document.getElementById('userName');

let password = "";

function validateName(element)
{
    let name = element.value.trim();    
    if(name === ""){
        setError(element, "Name cannot be empty");
    }else if (name.length < 3){
        setError(element, "Name must be at least 3 characters long");
    }else{
        clearError(element);
        validated = true;
    }
}

function checkEmailValidation(){
    
    let email = emailInput.value;
    
    if(email === ""){
        setError(emailInput, "Email cannot be empty");
    }
    else if(!validateEmail(email)){
        setError(emailInput, "Invalid email format");
    }
    else{
        clearError(emailInput);
        validated = true;
    }
}

function validatePassword(){

    password = passwordInput.value;

    if(password === ""){
        setError(passwordInput, "Password Cannot be empty !");
    }
    else if(password.length < 6){
        setError(passwordInput, "Password must be at least 6 characters long");
    }
    else{        
        clearError(passwordInput);
        validated = true;
    }
}

function confirmPasswordValidation(){

    if(confirmPassword.value === ""){
        setError(confirmPassword, "Confirm Password cannot be empty");
    }
    else if(confirmPassword.value != password){
        setError(confirmPassword, "Passwords do not match");
    }
    else{
        clearError(confirmPassword);
        validated = true;
    }
}

function validatePhoneNumber(){
    if(phoneNumber.value === ""){
        setError(phoneNumber, "Phone Number must be provided !");
    }
    else if(!isValidBdPhoneNumber(phoneNumber.value)){
        setError(phoneNumber, "The provided phone number is not valid !");
    }
    else{
        clearError(phoneNumber);
    }
}

fullName.addEventListener('blur', () => {validateName(fullName)});
emailInput.addEventListener('blur', () =>{checkEmailValidation()});
passwordInput.addEventListener('blur', () =>{validatePassword()});
phoneNumber.addEventListener('blur', () =>{validatePhoneNumber()});
userNameInput.addEventListener('blur', () =>{validateName(userNameInput)});
confirmPassword.addEventListener('blur', () => {confirmPasswordValidation()});


document.getElementById('submit-btn').addEventListener('click', (e) =>{
    validateName(fullName);
    checkEmailValidation();
    validatePassword();
    confirmPasswordValidation(); 
    validateName(userNameInput);
    validatePhoneNumber();

    if(!validated){
        e.preventDefault();
    }
});



function setError(element, message){
    const inputBox = element.parentElement;    
    const errorDisplay = inputBox.querySelector('.error');
    element.style.borderColor = '#ff3860';
    errorDisplay.innerText = message;
}

function clearError(element) {
    element.parentElement.querySelector('.error').textContent = "";
    element.style.borderColor = '#09c372';
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function isValidBdPhoneNumber(number)
{
	pattern = /^\+?(88)?0(19|14|17|13|18|16|15)\d{8}$/
	return number.match(pattern) ? true : false;
}
