let balance = 1000;  // Initial balance
let accountNumber = '123456';
let pin = '7890';

function login() {
  let enteredAccountNumber = document.getElementById("account-number").value;
  let enteredPin = document.getElementById("pin").value;

  if (enteredAccountNumber === accountNumber && enteredPin === pin) {
    document.getElementById("login-section").style.display = "none";
    document.getElementById("atm-menu-section").style.display = "block";
    updateBalanceText();
  } else {
    alert("Invalid account number or PIN.");
  }
}

function logout() {
  document.getElementById("atm-menu-section").style.display = "none";
  document.getElementById("login-section").style.display = "block";
}

function updateBalanceText() {
  document.getElementById("balance-text").innerText = `Balance: $${balance}`;
}

function showDeposit() {
  document.getElementById("deposit-section").style.display = "block";
}

function closeDeposit() {
  document.getElementById("deposit-section").style.display = "none";
}

function deposit() {
  let depositAmount = parseFloat(document.getElementById("deposit-amount").value);
  if (depositAmount > 0) {
    balance += depositAmount;
    updateBalanceText();
    closeDeposit();
  } else {
    alert("Please enter a valid amount.");
  }
}

function showWithdraw() {
  document.getElementById("withdraw-section").style.display = "block";
}

function closeWithdraw() {
  document.getElementById("withdraw-section").style.display = "none";
}

function withdraw() {
  let withdrawAmount = parseFloat(document.getElementById("withdraw-amount").value);
  if (withdrawAmount > 0 && withdrawAmount <= balance) {
    balance -= withdrawAmount;
    updateBalanceText();
    closeWithdraw();
  } else if (withdrawAmount > balance) {
    alert("Insufficient balance.");
  } else {
    alert("Please enter a valid amount.");
  }
}

function showGenerateMoney() {
  document.getElementById("generate-section").style.display = "block";
}

function closeGenerateMoney() {
  document.getElementById("generate-section").style.display = "none";
}

function generateMoney() {
  let generateAmount = parseFloat(document.getElementById("generate-amount").value);
  if (generateAmount > 0) {
    balance += generateAmount;
    updateBalanceText();
    closeGenerateMoney();
  } else {
    alert("Please enter a valid amount.");
  }
}
