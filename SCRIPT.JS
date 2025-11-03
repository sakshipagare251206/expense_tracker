// Elements
const balance = document.getElementById('balance');
const form = document.getElementById('transactionForm');
const list = document.getElementById('transactionList');
const nameInput = document.getElementById('transactionName');
const amountInput = document.getElementById('transactionAmount');
const typeInput = document.getElementById('transactionType');
const progressCircle = document.querySelector('.progress');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Update UI
function renderTransactions() {
  list.innerHTML = '';
  transactions.forEach(addTransactionDOM);
  updateBalance();
}

// Add to DOM
function addTransactionDOM(txn) {
  const li = document.createElement('li');
  li.classList.add('transaction-item', txn.type);
  li.innerHTML = `
    <span>${txn.name} - $${txn.amount.toFixed(2)}</span>
    <button class="delete-btn" onclick="deleteTransaction(${txn.id})">×</button>
  `;
  list.appendChild(li);
}

// Add transaction
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const amount = +amountInput.value;
  const type = typeInput.value;

  if (name === '' || amount <= 0) {
    alert('Please enter valid details!');
    return;
  }

  const txn = { id: Date.now(), name, amount, type };
  transactions.push(txn);

  saveToLocal();
  renderTransactions();
  form.reset();
});

// Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveToLocal();
  renderTransactions();
}

// Save to local storage
function saveToLocal() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Update balance and circle animation
function updateBalance() {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const total = income - expense;
  balance.textContent = total.toFixed(2);

  // Animate circle (progress depends on expense ratio)
  const ratio = expense === 0 && income === 0 ? 0 : (expense / (income + expense));
  const offset = 440 - (440 * (1 - ratio));
  progressCircle.style.strokeDashoffset = offset;
}

// Initial render
renderTransactions();
