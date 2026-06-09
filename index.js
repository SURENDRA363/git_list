let expenses = [];

function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;

  if (title === "" || amount === "") {
    alert("Please enter all fields");
    return;
  }

  const expense = {
    id: Date.now(),
    title,
    amount: Number(amount)
  };

  expenses.push(expense);

  updateUI();

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
}

function updateUI() {
  const expenseList = document.getElementById("expense-list");
  expenseList.innerHTML = "";

  let total = 0;

  expenses.forEach(expense => {
    total += expense.amount;

    const li = document.createElement("li");

    li.innerHTML = `
      ${expense.title} - ₹${expense.amount}
      <button onclick="deleteExpense(${expense.id})">X</button>
    `;

    expenseList.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function deleteExpense(id) {
  expenses = expenses.filter(expense => expense.id !== id);
  updateUI();
}