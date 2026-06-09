const balanceAmount = document.getElementById('balance-amount');
const totalIncome = document.getElementById('total-income');
const totalExpenses = document.getElementById('total-expenses');
const transactionList = document.getElementById('transaction-list');
const emptyState = document.getElementById('empty-state');
const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const typeInput = document.getElementById('type');
const transactionCount = document.getElementById('transaction-count');
const errorMessage = document.getElementById('error-message');

let transactions = [];

function updateTotals() {
    let income = 0;
    let expenses = 0;

    for (let i = 0; i < transactions.length; i++) {
        const transaction = transactions[i];
        if (transaction.type === 'income') {
            income = income + transaction.amount;
        } else if (transaction.type === 'expense') {
            expenses = expenses + transaction.amount;
        }
    }

    const balance = income - expenses;

    if (balance >= 0) {
        balanceAmount.textContent = '$' + balance.toFixed(2);
    } else {
        balanceAmount.textContent = '-$' + Math.abs(balance).toFixed(2);
    }

    totalIncome.textContent = '+$' + income.toFixed(2);
    totalExpenses.textContent = '-$' + expenses.toFixed(2);
    transactionCount.textContent = transactions.length;
}

function renderTransactions() {
    transactionList.innerHTML = '';

    if (transactions.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    for (let i = transactions.length - 1; i >= 0; i--) {
        const transaction = transactions[i];

        const li = document.createElement('li');
        li.classList.add('transaction-item');

        if (transaction.type === 'income') {
            li.classList.add('income-item');
        } else {
            li.classList.add('expense-item');
        }

        const sign = transaction.type === 'income' ? '+' : '-';

        li.innerHTML = `
            <div class="transaction-info">
                <span class="transaction-desc">${transaction.description}</span>
                <div class="transaction-meta">
                    <span class="category-badge">${transaction.category}</span>
                    <span>${transaction.date}</span>
                </div>
            </div>
            <div class="transaction-action">
                <span class="transaction-amt">${sign}$${transaction.amount.toFixed(2)}</span>
                <button class="btn-delete" onclick="deleteTransaction(${transaction.id})">&times;</button>
            </div>
        `;

        transactionList.appendChild(li);
    }
}

function addTransaction(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;
    const type = typeInput.value;

    if (description === '') {
        errorMessage.textContent = 'Error: Please enter a description.';
        errorMessage.style.display = 'block';
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        errorMessage.textContent = 'Error: Amount must be greater than 0.';
        errorMessage.style.display = 'block';
        return;
    }

    if (category === '') {
        errorMessage.textContent = 'Error: Please select a category.';
        errorMessage.style.display = 'block';
        return;
    }

    errorMessage.style.display = 'none';
    errorMessage.textContent = '';

    const newTransaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        category: category,
        type: type,
        date: new Date().toLocaleDateString()
    };

    transactions.push(newTransaction);

    updateTotals();
    renderTransactions();
    form.reset();
}

function deleteTransaction(id) {
    transactions = transactions.filter(function (transaction) {
        return transaction.id !== id;
    });

    updateTotals();
    renderTransactions();
}

function init() {
    renderTransactions();
    updateTotals();
    form.addEventListener('submit', addTransaction);
}

init();
