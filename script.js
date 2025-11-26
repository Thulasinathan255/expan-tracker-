let expenses = [];
let total = 0;
let editIndex = -1;

const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

function renderList() {
  expenseList.innerHTML = "";
  total = 0;

  expenses.forEach((item, index) => {
    total += item.amount;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>₹${item.amount}</td>
      <td>
        <div class="action-btns">
          <button class="edit" onclick="editExpense(${index})">Edit</button>
          <button class="delete" onclick="deleteExpense(${index})">Delete</button>
        </div>
      </td>
    `;
    expenseList.appendChild(row);
  });

  totalDisplay.textContent = `Total: ₹${total}`;
}

function addExpense() {
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value.trim());

  if (!name || isNaN(amount) || amount <= 0) return alert("Enter valid data!");

  if (editIndex === -1) {
    expenses.push({ name, amount });
  } else {
    expenses[editIndex] = { name, amount };
    editIndex = -1;
    addBtn.textContent = "Add";
  }

  nameInput.value = "";
  amountInput.value = "";
  renderList();
}

function editExpense(index) {
  const item = expenses[index];
  nameInput.value = item.name;
  amountInput.value = item.amount;
  addBtn.textContent = "Update";
  editIndex = index;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderList();
}

function clearAll() {
  expenses = [];
  renderList();
}

addBtn.addEventListener("click", addExpense);
clearBtn.addEventListener("click", clearAll);

renderList();
