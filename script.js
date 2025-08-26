console.log('I am a student')
// login button script function
document.getElementById('login-button').addEventListener('click', function (event) {
    event.preventDefault()

    const mobileNumber = 12345678910;
    const pinNumber = 1234;

    const mobileNumberValue = document.getElementById('mobile-number').value
    const mobileNumberValueConvert = parseInt(mobileNumberValue);
    console.log(mobileNumberValueConvert);
    const pinNumberValue = document.getElementById('pin-number').value
    const pinNumberValueConvert = parseInt(pinNumberValue);
    console.log(pinNumberValueConvert);

    // condition
    if (mobileNumberValueConvert === mobileNumber && pinNumberValueConvert === pinNumber) {
        window.location.href = "./home1.html"
    }
    else {
        alert('Invalid credentials')
    }
})