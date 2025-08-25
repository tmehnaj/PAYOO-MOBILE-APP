// add money

const addMoneyBlock = document.getElementById('add-money-block');
addMoneyBlock.addEventListener('click', function(){
    const sections = document.getElementsByClassName('section');
    for(const section of sections){
        section.classList.replace('block','hidden');
    }
    const addMoneySection = document.getElementById('add-money-section');
    addMoneySection.classList.replace('hidden','block');
})


const validPin = 1234;
const addMoneyButton = document.getElementById('add-money-btn');
addMoneyButton.addEventListener('click', function(event){
    event.preventDefault();
   const selectBank = document.getElementById('bank').value;
    const accountNumber = document.getElementById('account-number').value;
    const addAmount = parseInt(document.getElementById('add-amount').value);
    const pin = parseInt(document.getElementById('add-pin').value);
    
    // validation check
    if(accountNumber.length < 11){
        alert('Invalid account number');
        return;
    }
    if(pin !== validPin){
        alert('Invalid pin');
        return;
    }


    const balanceShown = document.getElementById('available-balance');
    let availableBalance = parseInt(balanceShown.innerText)

    availableBalance = availableBalance + addAmount;

    balanceShown.innerText = availableBalance;

    document.getElementById('add-amount').value = '';
    document.getElementById('add-pin').value = '';
    document.getElementById('bank').value = '';
    document.getElementById('account-number').value = '';

})

// cash out toggling

const cashoutBlock = document.getElementById('cashout-block');
cashoutBlock.addEventListener('click', function(){
    const sections = document.getElementsByClassName('section');
    for(const section of sections){
        section.classList.replace('block','hidden');
    }
    const cashoutSection = document.getElementById('cashout-section');
    cashoutSection.classList.replace('hidden','block');
})

//cash out

const withdrawButton = document.getElementById('withdraw-money-btn');
console.log(withdrawButton);
withdrawButton.addEventListener('click',function(event){
    event.preventDefault();
    const accountNumber = document.getElementById('account-number').value;
    const pin = parseInt(document.getElementById('add-pin').value);
    
    const amount = parseInt(document.getElementById('amount').value);
    console.log(amount);
    // validation check
    // if(accountNumber.length < 11){
    //     alert('Invalid account number');
    //     return;
    // }
    // if(pin !== validPin){
    //     alert('Invalid pin');
    //     return;
    // }


    const balanceShown = document.getElementById('available-balance');
    let availableBalance = parseInt(balanceShown.innerText)

    availableBalance = availableBalance - amount;

    balanceShown.innerText = availableBalance;

    document.getElementById('amount').value = '';
    document.getElementById('add-pin').value = '';
    document.getElementById('account-number').value = '';
})