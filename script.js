// Global variables and DOM selections

const form = document.querySelector("#todo-form");
const todoList = document.querySelector("#todo-list");
const checkBoxDom = document.querySelector("todo-checkbox");
const errorMessage = document.querySelector("#error-message");
console.log(form);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  var input = document.querySelector("#todo-input");
  var newTask = input.value;
  console.log(newTask);
  if (newTask.length < 3) {
    console.log("Length too short");
    errorMessage.textContent = "Todo must be at least 3 characters long";
    errorMessage.classList.add("show");
  } else {
    input.value = "";
    errorMessage.classList.remove("show");

    const checkBox = document.createElement("input");
    checkBox.classList.add("todo-checkbox");
    checkBox.type = "checkBox";

    const newText = document.createElement("span");
    newText.classList.add("todo-text");
    newText.innerHTML = newTask;

    const actionDiv = document.createElement("div");
    actionDiv.classList.add("todo-actions");
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";
    actionDiv.appendChild(deleteBtn);

    //   newItem.innerHTML = newTask;
    const parentItem = document.createElement("li");
    parentItem.classList.add("todo-item");
    parentItem.appendChild(checkBox);
    parentItem.appendChild(newText);
    parentItem.appendChild(actionDiv);

    todoList.appendChild(parentItem);
  }
});

todoList.addEventListener("change", (e) => {
  if (e.target.classList.contains("todo-checkbox")) {
    const box = document.querySelector(".todo-checkbox");
    const todoItem = e.target.closest(".todo-item");

    if (box.checked) {
      todoItem.classList.add("completed");
    } else {
      todoItem.classList.remove("completed");
    }
  }
});

todoList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const todoItem = e.target.closest(".todo-item");
    todoItem.remove();
  }
});

function saveStorage() {
  const tempArray = [];
  document.querySelectorAll(".todo-item").forEach((item) => {
    const text = item.querySelector(".todo-text").textContent;
    const completed = item.classList.contains("completed");
    tempArray.push({ text, completed });
  });
  localStorage.setItem("tempArray", JSON.stringify(tempArray));
}

function loadStorage() {
  const saved = JSON.parse(localStorage.getItem("tempArray")) || [];
  saved.forEach(({ text, completed }) => {
    const li = document.createElement("li");
    li.classList.add("todo-item");
    if (completed) li.classList.add("completed");

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.classList.add("todo-checkbox");
    checkBox.checked = completed;

    const span = document.createElement("span");
    span.classList.add("todo-text");
    span.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";

    const actionDiv = document.createElement("div");
    actionDiv.classList.add("todo-actions");
    actionDiv.appendChild(deleteBtn);

    li.appendChild(checkBox);
    li.appendChild(span);
    li.appendChild(actionDiv);

    document.querySelector("#todo-list").appendChild(li);
  });
}

window.addEventListener("DOMContentLoaded", loadStorage);

document
  .querySelector("#todo-form")
  .addEventListener("submit", () => saveStorage());
document
  .querySelector("#todo-list")
  .addEventListener("change", () => saveStorage());
document
  .querySelector("#todo-list")
  .addEventListener("click", () => saveStorage());
