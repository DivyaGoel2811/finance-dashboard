let transactions = [
  { date: "2026-04-01", category: "Salary", amount: 50000, type: "income" },
  { date: "2026-04-02", category: "Food", amount: 800, type: "expense" },
  { date: "2026-04-03", category: "Shopping", amount: 2000, type: "expense" },
  { date: "2026-04-04", category: "Food", amount: 600, type: "expense" }
];

const tableBody = document.getElementById("tableBody");

function updateDashboard() {
  let income = 0, expense = 0;

  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  document.getElementById("balance").innerText = "₹" + (income - expense);
  document.getElementById("income").innerText = "₹" + income;
  document.getElementById("expense").innerText = "₹" + expense;

  generateInsights();
}

function renderTable(data) {
  tableBody.innerHTML = "";

  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="4">No data found</td></tr>`;
    return;
  }

  data.forEach(t => {
    tableBody.innerHTML += `
      <tr>
        <td>${t.date}</td>
        <td>${t.category}</td>
        <td>₹${t.amount}</td>
        <td>${t.type}</td>
      </tr>
    `;
  });
}

// SEARCH
document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(value)
  );
  renderTable(filtered);
});

// FILTER
document.getElementById("filter").addEventListener("change", e => {
  const value = e.target.value;
  if (value === "All") renderTable(transactions);
  else renderTable(transactions.filter(t => t.category === value));
});

// ROLE SWITCH
document.getElementById("role").addEventListener("change", e => {
  document.getElementById("addBtn").style.display =
    e.target.value === "Admin" ? "block" : "none";
});

// INSIGHTS (SMART 🔥)
function generateInsights() {
  let categorySpend = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      categorySpend[t.category] =
        (categorySpend[t.category] || 0) + t.amount;
    }
  });

  let maxCategory = Object.keys(categorySpend).reduce((a, b) =>
    categorySpend[a] > categorySpend[b] ? a : b
  );

  document.getElementById("insight").innerText =
    `💡 You spend most on ${maxCategory}`;
}

// CHARTS
new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: ["Week1", "Week2", "Week3", "Week4"],
    datasets: [{
      label: "Balance Trend",
      data: [20000, 30000, 25000, 40000]
    }]
  }
});

new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: ["Food", "Shopping"],
    datasets: [{
      data: [1400, 2000]
    }]
  }
});

// INIT
updateDashboard();
renderTable(transactions);