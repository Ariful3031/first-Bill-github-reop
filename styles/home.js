
// add Money features

// togline  btn add money
document.getElementById('btn-add-money').addEventListener('click', function () {

    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('transfer-money-parent').style.display = 'none'
    document.getElementById('get-bonus-parent').style.display = 'none'
    document.getElementById('pay-bill-parent').style.display = 'none'
    document.getElementById('transactions-parent').style.display = 'none'

    document.getElementById('add-money-parent').style.display = 'block'
})
// condition of add money 

const mainPin = "1234";
document.getElementById('btn-added-money').addEventListener('click', function (event) {
    event.preventDefault()
    const addNumber = document.getElementById('add-number').value
    if (addNumber.length !== 11) {
        alert('please set a 11 digit phone number')
        return;
    }
    const addAmount = parseInt(document.getElementById('add-amount').value)
    const addPinNumber = document.getElementById('add-pin-number').value
    if (addPinNumber !== mainPin) {
        alert('please add your valid pin number');
        return;
    }
    const mainAvailableBalance = parseInt(document.getElementById('main-available-balance').innerText)

    const newMainAvailableBalance = mainAvailableBalance + addAmount;

    document.getElementById('main-available-balance').innerText = newMainAvailableBalance;


})
// button colour hover
document.getElementById('btn-added-money').addEventListener('click', function (event) {
    const forms = document.getElementsByClassName('form-btn')

    console.log(forms);

})


// cash Out features 

// togline btn-cash-out
document.getElementById('btn-cash-out').addEventListener('click', function () {

    document.getElementById('add-money-parent').style.display = 'none'
    document.getElementById('transfer-money-parent').style.display = 'none'
    document.getElementById('get-bonus-parent').style.display = 'none'
    document.getElementById('pay-bill-parent').style.display = 'none'
    document.getElementById('transactions-parent').style.display = 'none'

    document.getElementById('cash-out-parent').style.display = 'block'
})
//  cash out condition 
const cashOutPin = "1234";
document.getElementById('btn-cash-out-withdraw').addEventListener('click', function (event) {
    event.preventDefault()
    const cashOutNumber = document.getElementById('cash-out-number').value
    if (cashOutNumber.length !== 11) {
        alert('please set a 11 digit phone number')
        return;
    }
    const cashOutAmount = parseInt(document.getElementById('cash-out-amount').value)
    const cashOutPinNumber = document.getElementById('cash-out-pin-number').value
    if (cashOutPinNumber !== cashOutPin) {
        alert('please add your valid pin number');
        return;
    }
    const cashOutMainAvailableBalance = parseInt(document.getElementById('main-available-balance').innerText)

    const cashOutNewMainAvailableBalance = cashOutMainAvailableBalance - cashOutAmount;

    document.getElementById('main-available-balance').innerText = cashOutNewMainAvailableBalance;

})

// transfer features
//  togline btn-transfer-money
document.getElementById('btn-transfer-money').addEventListener('click', function () {
    document.getElementById('add-money-parent').style.display = 'none'
    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('get-bonus-parent').style.display = 'none'
    document.getElementById('pay-bill-parent').style.display = 'none'
    document.getElementById('transactions-parent').style.display = 'none'

    document.getElementById('transfer-money-parent').style.display = 'block'

})
//  transfer condition 
const transferPin = "1234";
document.getElementById('btn-transfer').addEventListener('click', function (event) {
    event.preventDefault()
    const transferNumber = document.getElementById('transfer-number').value
    if (transferNumber.length !== 11) {
        alert('please set a 11 digit phone number')
        return;
    }
    const transferAmount = parseInt(document.getElementById('transfer-amount').value)
    const transferPinNumber = document.getElementById('transfer-pin-number').value
    if (transferPinNumber !== transferPin) {
        alert('please add your valid pin number');
        return;
    }
    const transferMainAvailableBalance = parseInt(document.getElementById('main-available-balance').innerText)

    const transferNewMainAvailableBalance = transferMainAvailableBalance - transferAmount;

    document.getElementById('main-available-balance').innerText = transferNewMainAvailableBalance;

})

// get Bonus features

//  togline btn- get-bonus
document.getElementById('btn- get-bonus').addEventListener('click', function () {
    document.getElementById('add-money-parent').style.display = 'none'
    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('transfer-money-parent').style.display = 'none'
    document.getElementById('pay-bill-parent').style.display = 'none'
    document.getElementById('transactions-parent').style.display = 'none'

    document.getElementById('get-bonus-parent').style.display = 'block'
})
// get bonus condition


// pay bill features

//  togline btn-pay-bill
document.getElementById('btn-pay-bill').addEventListener('click', function () {
    document.getElementById('add-money-parent').style.display = 'none'
    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('transfer-money-parent').style.display = 'none'
    document.getElementById('get-bonus-parent').style.display = 'none'
    document.getElementById('transactions-parent').style.display = 'none'

    document.getElementById('pay-bill-parent').style.display = 'block'
})
// pay bill condition
const payBillPin = "1234";
document.getElementById('btn-pay-billed').addEventListener('click', function (event) {
    event.preventDefault()
    const payBillNumber = document.getElementById('pay-bill-number').value
    if (payBillNumber.length !== 11) {
        alert('please set a 11 digit phone number')
        return;
    }
    const payBillAmount = parseInt(document.getElementById('pay-bill-amount').value)
    const payBillPinNumber = document.getElementById('pay-bill-pin-number').value
    if (payBillPinNumber !== payBillPin) {
        alert('please add your valid pin number');
        return;
    }
    const payBillMainAvailableBalance = parseInt(document.getElementById('main-available-balance').innerText)

    const payBillNewMainAvailableBalance = payBillMainAvailableBalance - payBillAmount;

    document.getElementById('main-available-balance').innerText = payBillNewMainAvailableBalance;
})







// toggline features section






// btn-transactions
document.getElementById('btn-transactions').addEventListener('click', function () {

    document.getElementById('add-money-parent').style.display = 'none'
    document.getElementById('cash-out-parent').style.display = 'none'
    document.getElementById('transfer-money-parent').style.display = 'none'
    document.getElementById('get-bonus-parent').style.display = 'none'
    document.getElementById('pay-bill-parent').style.display = 'none'

    document.getElementById('transactions-parent').style.display = 'block'
})




