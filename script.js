console.log('jsjss')
const logInButton = document.getElementById('login-button');
console.log(logInButton);
logInButton.addEventListener('click', function(e){
    e.preventDefault();
    const number = 1729743236;
    const pin = 1234;
    const mobileNumberValue = parseInt(document.getElementById('mobile-number').value);
 //parseint to convert string value into integer number
    const pinValue = parseInt(document.getElementById('password').value);
   
    //check if the mobile number and pin is correct
    if(typeof mobileNumberValue !== 'number' || typeof pinValue !== 'number'){
        alert('input must be a number');
        return 'Invalid';
    } 
    else{
        if(mobileNumberValue === number && pinValue === pin){
            window.location.href = "./home.html";
        }
        else{
          alert('Invalid Credential');
        }
    }
})