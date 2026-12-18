const form = document.getElementById("ledger-form");
const entriesList = document.getElementById("entries");
const emptyMessage = document.getElementById("empty-message");

let entries = JSON.parse(localStorage.getItem("my-ledger") || "[]");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const entry = {
    description: document.getElementById("description").value,
    amount: Number(document.getElementById("amount").value),
    type: document.getElementById("type").value,
    date: document.getElementById("date").value
  };

  entries.push(entry);
  saveEntries();
  form.reset();
  showEntries();
});

function saveEntries() {
  localStorage.setItem("my-ledger", JSON.stringify(entries));
}

function showEntries() {
  entriesList.innerHTML = "";

  let incomeTotal = 0;
  let expenseTotal = 0;

  entries.forEach(function (entry, index) {
    if (entry.type === "income") {
      incomeTotal += entry.amount;
    } else {
      expenseTotal += entry.amount;
    }

    const row = document.createElement("li");
    row.className = "entry";

    const info = document.createElement("span");
    info.className = "entry-info";

    const description = document.createElement("strong");
    description.textContent = entry.description;

    const date = document.createElement("small");
    date.textContent = entry.date;

    const amount = document.createElement("strong");
    const sign = entry.type === "income" ? "+₦" : "−₦";
    amount.textContent = sign + entry.amount.toFixed(2);
    amount.className =
      entry.type === "income" ? "income-amount" : "expense-amount";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    deleteButton.type = "button";

    deleteButton.addEventListener("click", function () {
      entries.splice(index, 1);
      saveEntries();
      showEntries();
    });

    info.append(description, date);
    row.append(info, amount, deleteButton);
    entriesList.append(row);
  });

  document.getElementById("income").textContent =
    "₦" + incomeTotal.toFixed(2);

  document.getElementById("expenses").textContent =
    "₦" + expenseTotal.toFixed(2);

  document.getElementById("balance").textContent =
    "₦" + (incomeTotal - expenseTotal).toFixed(2);

  emptyMessage.hidden = entries.length > 0;
}

showEntries();