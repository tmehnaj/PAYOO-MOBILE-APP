// global variable
const validPin = 1234;
const transactionsHistory = [];

// common/re-usable code
function getValueNumber(id) {
    return parseInt(document.getElementById(id).value);
}

function getValue(id) {
    return document.getElementById(id).value;
}

function setBlank(id) {
    document.getElementById(id).value = '';
}

function getInnerText(id){
   return parseInt(document.getElementById(id).innerText);
}
function setInnerText(value){
    document.getElementById('available-balance').innerText = value;
}

function toggleForm(id){
    const sections = document.getElementsByClassName('section');
    console.log(sections)
    for (const section of sections) {
        section.classList.replace('block', 'hidden');
    }
   document.getElementById(id).classList.replace('hidden', 'block');
}

function toggleBlock(id){
    const blockButton = document.getElementsByClassName('block-btn');
    for(const btn of blockButton){
        btn.classList.replace('border-[#0874F2]','border-[#080808]/50');
        btn.classList.remove('bg-[#0874F2]/5');
    }
    document.getElementById(id).classList.replace('border-[#080808]/50','border-[#0874F2]');
    document.getElementById(id).classList.add('bg-[#0874F2]/5');
}


//add money feature
document.getElementById('add-money-btn').addEventListener('click', function (event) {
    event.preventDefault();
    const selectBank = getValue('bank');
    const accountNumber = getValue('account-number');
    const addAmount = getValueNumber('add-amount');
    const pin = getValueNumber('add-pin');

    // validation check
    if (accountNumber.length < 11) {
        alert('Invalid account number');
        return;
    }
    if (pin !== validPin) {
        alert('Invalid pin');
        return;
    }
    if(addAmount<=0){
        alert('must be greater than zero');
        return;
    }
    let availableBalance = getInnerText('available-balance');
    availableBalance = availableBalance + addAmount;
    setInnerText(availableBalance);

    const transactionsObject = {
        name: 'Add Money',
        date: new Date().toLocaleTimeString()
    }    

    transactionsHistory.push(transactionsObject);
    console.log(transactionsHistory);

    setBlank('add-amount');
    setBlank('add-pin');
    //setBlank('bank');
    setBlank('account-number');

})


//cash out feature

 document.getElementById('withdraw-money-btn').addEventListener('click', function (event) {
    event.preventDefault();
    const amount = getValueNumber('amount');
    let availableBalance = getInnerText('available-balance');
    if(amount<=0 || amount > availableBalance){
        alert('invalid amount');
        return;
    }

    availableBalance = availableBalance - amount;
    setInnerText(availableBalance);
    const transactionsObject = {
        name: 'Cash Out',
        date: new Date().toLocaleTimeString()
    }    

    transactionsHistory.push(transactionsObject);
    console.log(transactionsHistory);
    setBlank('amount');
    setBlank('add-pin');
    setBlank('account-number');
})

// transfer money feature
 document.getElementById('transfer-money-btn').addEventListener('click', function (event) {
    event.preventDefault();
    const transferAmount = getValueNumber('transfer-amount');
    let availableBalance = getInnerText('available-balance');
    availableBalance = availableBalance - transferAmount;
    setInnerText(availableBalance);
    const transactionsObject = {
        name: 'Transfer Money',
        date: new Date().toLocaleTimeString()
    }    

    transactionsHistory.push(transactionsObject);
    console.log(transactionsHistory);
    setBlank('transfer-amount');
})

//transaction history

 document.getElementById('transactions-block').addEventListener('click', function (event) {
    const transactionContainer = document.getElementById('transaction-container');
    transactionContainer.innerHTML = '';
    for(const transaction of transactionsHistory ){
       const card = document.createElement('div');
       card.innerHTML = `
         <div class=" mx-7 my-4 p-3 shadow-[10px_5px_20px_rgba(0,0,0,0.3)] flex items-center justify-between rounded-2xl">
                <div class="flex items-center pl-2">
                    <div class="m-1 p-5 bg-[#F4F5F7] rounded-full">
                        <img src="./assets/wallet1.png" alt="">
                    </div>
                    <div>
                        <h3 class="font-bold text-lg">${transaction.name}</h3>
                        <p class="text-[#080808]/70">${transaction.date}</p>
                    </div>
                </div>
                <div><i class="fa-solid fa-ellipsis-vertical pr-2"></i></div>
            </div>
       `;
       transactionContainer.appendChild(card);
    }
 })

 //latest payment

 document.getElementById('brand-logo').addEventListener('click', function (event) {
    const latestPaymentContainer = document.getElementById('latest-payment-container');
    latestPaymentContainer.innerHTML = '';
    const reverseTransactionsHistory = transactionsHistory.reverse();
    for(const payment of  reverseTransactionsHistory){
       const div = document.createElement('div');
       div.innerHTML = `
         <div class=" mx-7 my-4 p-3 shadow-[10px_5px_20px_rgba(0,0,0,0.3)] flex items-center justify-between rounded-2xl">
                <div class="flex items-center pl-2">
                    <div class="m-1 p-5 bg-[#F4F5F7] rounded-full">
                        <img src="./assets/wallet1.png" alt="">
                    </div>
                    <div>
                        <h3 class="font-bold text-lg">${payment.name}</h3>
                        <p class="text-[#080808]/70">${payment.date}</p>
                    </div>
                </div>
                <div><i class="fa-solid fa-ellipsis-vertical pr-2"></i></div>
            </div>
       `;
       latestPaymentContainer.appendChild(div);
    }
 })
//all toggle here
// add money toggle

 document.getElementById('add-money-block').addEventListener('click', function () {
    toggleForm('add-money-section');
    toggleBlock('add-money-block');
})

// cash out toggling

 document.getElementById('cashout-block').addEventListener('click', function () {
   toggleForm('cashout-section');
   toggleBlock('cashout-block');
})

// transfar money toggling

 document.getElementById('transfar-block').addEventListener('click', function () {
   toggleForm('transfer-money-section');
   toggleBlock('transfar-block');
})

//get bonus toggling
 document.getElementById('bonus-block').addEventListener('click', function () {
   toggleForm('get-bonus-section');
   toggleBlock('bonus-block');
})

//pay bill toggling


 document.getElementById('pay-bill-block').addEventListener('click', function () {
   toggleForm('pay-bill-section');
   toggleBlock('pay-bill-block');
})

//transactions toggling

 document.getElementById('transactions-block').addEventListener('click', function () {
   toggleForm('transactions-section');
   toggleBlock('transactions-block');
})

//latest payment toggle
 document.getElementById('brand-logo').addEventListener('click', function () {
   toggleForm('latest-payment-section');
   
})

