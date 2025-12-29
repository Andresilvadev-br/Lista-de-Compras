const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const itemList = document.getElementById("itemList");
const alertBox = document.getElementById("alert");
const closeAlert = document.getElementById("closeAlert");

const initialItems = [
  "Pão de forma",
  "Café preto",
  "Suco de laranja",
  "Bolacha"
];

function showAlert() {
  alertBox.classList.remove("hidden");
  setTimeout(() => alertBox.classList.add("hidden"), 3000);
}

closeAlert.addEventListener("click", () => {
  alertBox.classList.add("hidden");
});

function createItem(text) {
  const li = document.createElement("li");

  const left = document.createElement("div");
  left.className = "item-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.textContent = text;

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");
  });

  left.appendChild(checkbox);
  left.appendChild(span);

  const removeBtn = document.createElement("button");
  removeBtn.className = "remove";
  removeBtn.innerHTML = "🗑";

  removeBtn.addEventListener("click", () => {
    li.remove();
    showAlert();
  });

  li.appendChild(left);
  li.appendChild(removeBtn);

  itemList.appendChild(li);
}

addBtn.addEventListener("click", () => {
  const value = itemInput.value.trim();
  if (!value) return;

  createItem(value);
  itemInput.value = "";
});

itemInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addBtn.click();
});

initialItems.forEach(item => createItem(item));
