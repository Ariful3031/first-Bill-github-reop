const transactionsData = [];

// function to get input value of number
function getInputValueNumber(input1) {
    const inputField = document.getElementById(input1);
    const inputFieldValue = inputField.value;
    const inputFieldValueNumber = parseInt(inputFieldValue);
    return inputFieldValueNumber;
}
// function to get input innerText number
function getInputInnerTextNumber(input1) {
    const inputField = document.getElementById(input1);
    const inputFieldValue = inputField.innerText;
    const inputFieldValueNumber = parseInt(inputFieldValue);
    return inputFieldValueNumber;
}
// function to get input Value
function getInputValue(input1) {
    const inputField = document.getElementById(input1);
    const inputFieldValue = inputField.value;
    return inputFieldValue;
}
// toggling function 
function togglingValue(input) {
    const forms = document.getElementsByClassName("form");
    for (const form of forms) {
        form.style.display = "none"
    }
    document.getElementById(input).style.display = "block"
}
// function button color toggling
function toggleButtonColor(input) {
    const formBtns = document.getElementsByClassName("form-btn")
    for (const btn of formBtns) {
        btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
        btn.classList.add("border-[#0808081a]")
    }
    document.getElementById(input).classList.remove("border-[#0808081a]")
    document.getElementById(input).classList.add("border-[#0874f2]", "bg-[#0874f20d]")

}


//   add money features Starts
const addPin = 1234;
document.getElementById("btn-added-money").addEventListener("click", function (event) {
    event.preventDefault()
    const selectBank = getInputValue("add-select-bank");
    const addNumber = getInputValue("add-number")
    if (addNumber.length !== 11) {
        alert('please set valid number')
        return;
    }
    const addPinNumber = getInputValueNumber("add-pin-number");
    if (addPin !== addPinNumber) {
        alert("please set valid pin number")
        return;
    }
    const addAmount = getInputValueNumber('add-amount');
    if (addAmount <= 0) {
        alert("invalid amount")
        return;
    }
    const mainAvailableBalance = getInputInnerTextNumber("main-available-balance");
    const newMainAvailableBalance = mainAvailableBalance + addAmount;
    document.getElementById("main-available-balance").innerText = newMainAvailableBalance;

    const data = {
        name: "Add Money",
        date: new Date().toLocaleTimeString()
    }
    transactionsData.push(data);
})

// cash out features starts
const cashOutPin = 1234;
document.getElementById("btn-cash-out-withdraw").addEventListener("click", function (event) {
    event.preventDefault()
    const cashOutNumber = getInputValue("cash-out-number")
    if (cashOutNumber.length !== 11) {
        alert('please set valid number')
        return;
    }
    const cashOutPinNumber = getInputValueNumber("cash-out-pin-number");
    if (cashOutPin !== cashOutPinNumber) {
        alert("please set valid pin number")
        return;
    }
    const cashOutAmount = getInputValueNumber('cash-out-amount');
    const mainAvailableBalance = getInputInnerTextNumber("main-available-balance");
    if (cashOutAmount <= 0 || cashOutAmount > mainAvailableBalance) {
        alert("invalid Amount")
        return;
    }
    const cashOutNewMainAvailableBalance = mainAvailableBalance - cashOutAmount;
    document.getElementById("main-available-balance").innerText = cashOutNewMainAvailableBalance;

    const data = {
        name: "Cash Out",
        date: new Date().toLocaleTimeString()
    }
    transactionsData.push(data);
})

// transfer features starts
const transferPin = 1234;
document.getElementById("btn-transfer").addEventListener("click", function (event) {
    event.preventDefault()
    const transferNumber = getInputValue("transfer-number")
    if (transferNumber.length !== 11) {
        alert('please set valid number')
        return;
    }
    const transferPinNumber = getInputValueNumber("transfer-pin-number");
    if (transferPin !== transferPinNumber) {
        alert("please set valid pin number")
        return;
    }
    const transferAmount = getInputValueNumber('transfer-amount');
    const mainAvailableBalance = getInputInnerTextNumber("main-available-balance");
    if (transferAmount <= 0 || transferAmount > mainAvailableBalance) {
        alert("Invalid amount")
        return;
    }
    const transferNewMainAvailableBalance = mainAvailableBalance - transferAmount;
    document.getElementById("main-available-balance").innerText = transferNewMainAvailableBalance;

    const data = {
        name: "Transfer Money",
        date: new Date().toLocaleTimeString()
    }
    transactionsData.push(data);
})

// get bonus features starts
document.getElementById("btn-get-bonus").addEventListener("click", function (event) {
    event.preventDefault()

    const bonusAmount = getInputValueNumber('get-bonus-amount');
    if (bonusAmount <= 0) {
        alert('Invalid amout')
        return;
    }
    const mainAvailableBalance = getInputInnerTextNumber("main-available-balance");
    const bonusNewMainAvailableBalance = mainAvailableBalance + bonusAmount;
    document.getElementById("main-available-balance").innerText = bonusNewMainAvailableBalance;

    const data = {
        name: "Bonus Money",
        date: new Date().toLocaleTimeString()
    }
    transactionsData.push(data);
})
// pay bill features starts
const payBillPin = 1234;
document.getElementById("btn-pay-billed").addEventListener("click", function (event) {
    event.preventDefault()
    const selectBank = getInputValue("pay-bill-select-bank");
    const payBillNumber = getInputValue("pay-bill-number")
    if (payBillNumber.length !== 11) {
        alert('please set valid number')
        return;
    }
    const payBillPinNumber = getInputValueNumber("pay-bill-pin-number");
    if (payBillPin !== payBillPinNumber) {
        alert("please set valid pin number")
        return;
    }
    const payBillAmount = getInputValueNumber('pay-bill-amount');
    const mainAvailableBalance = getInputInnerTextNumber("main-available-balance");
    if (payBillAmount <= 0 || payBillAmount > mainAvailableBalance) {
        alert("Invalid amount")
        return;
    }
    const payBillNewMainAvailableBalance = mainAvailableBalance - payBillAmount;
    document.getElementById("main-available-balance").innerText = payBillNewMainAvailableBalance;

    const data = {
        name: "Pay Bill",
        date: new Date().toLocaleTimeString()
    }
    transactionsData.push(data);
})
// transactions features starts
document.getElementById("btn-transactions").addEventListener("click", function (event) {
    event.preventDefault()
    const transactionContainer = document.getElementById("transaction-container");
    transactionContainer.innerText = "";

    for (const data of transactionsData) {
        const createDiv = document.createElement("div")
        createDiv.innerHTML = `
          <div class="flex justify-between items-center  bg-white mt-3 px-4 py-3 rounded-xl">
                    <div class="flex items-center gap-3">
                        <div class="p-3 rounded-full bg-[#f4f5f7] ">
                            <img src="./assets/wallet1.png" alt="" class="size-6">
                        </div>
                        <div>
                            <h3>${data.name}</h3>
                            <p>${data.date}</p>
                        </div>
                    </div>
                    <i class="fa-solid fa-ellipsis-vertical"></i>
                </div>
        `

        transactionContainer.appendChild(createDiv)
    }

})

// toggling section starts

document.getElementById('btn-add-money').addEventListener('click', function (e) {
    togglingValue("add-money-parent")
    // function button color toggle
    toggleButtonColor("btn-add-money")
})
document.getElementById('btn-cash-out').addEventListener('click', function (e) {
    togglingValue("cash-out-parent")
    // function button color toggle
    toggleButtonColor("btn-cash-out")
})
document.getElementById('btn-transfer-money').addEventListener('click', function (e) {
    togglingValue("transfer-money-parent")
    // function button color toggle
    toggleButtonColor("btn-transfer-money")
})
document.getElementById('btn- get-bonus').addEventListener('click', function (e) {
    togglingValue("get-bonus-parent")
    // function button color toggle
    toggleButtonColor("btn- get-bonus")
})
document.getElementById('btn-pay-bill').addEventListener('click', function (e) {
    togglingValue("pay-bill-parent")
    // function button color toggle
    toggleButtonColor("btn-pay-bill")
})
document.getElementById('btn-transactions').addEventListener('click', function (e) {
    togglingValue("transactions-parent")
    // function button color toggle
    toggleButtonColor("btn-transactions")
})



