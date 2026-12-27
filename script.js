const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const addButton = document.getElementById("add");
const list = document.getElementById("list");
const totalText = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

function updateChart() {
  if (typeof Chart === "undefined") return; // chart library didn't load

  const totals = {};
  expenses.forEach(function (expense) {
    const category = expense.category || "📦 Other";
    totals[category] = (totals[category] || 0) + expense.amount;
  });

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("chart"), {
    type: "doughnut",
    data: {
      labels: Object.keys(totals),
      datasets: [{ data: Object.values(totals) }]
    }
  });
}

function showExpenses() {
  list.innerHTML = "";
  let total = 0;

  expenses.forEach(function (expense, index) {
    const item = document.createElement("li");
    const category = expense.category || "📦 Other";
    item.textContent = category + " · " + expense.name + " - ₹" + expense.amount;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      expenses.splice(index, 1);
      saveAndShow();
    });

    item.appendChild(deleteButton);
    list.appendChild(item);
    total = total + expense.amount;
  });

  totalText.textContent = total;
  updateChart();
}

function saveAndShow() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  showExpenses();
}

addButton.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);

  if (name === "" || amount <= 0) {
    alert("Enter a name and a valid amount");
    return;
  }

  expenses.push({ name: name, amount: amount, category: categoryInput.value });
  saveAndShow();

  nameInput.value = "";
  amountInput.value = "";
});

showExpenses();