const STORAGE_KEY = "todos";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");

let todos = loadTodos();

function loadTodos() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";

  for (const todo of todos) {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "");
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.setAttribute("aria-label", "Mark as done");

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = todo.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.type = "button";
    del.textContent = "×";
    del.setAttribute("aria-label", "Delete task");

    li.append(checkbox, text, del);
    list.appendChild(li);
  }

  emptyState.hidden = todos.length > 0;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2), text, done: false });
  saveTodos();
  render();
  input.value = "";
  input.focus();
});

list.addEventListener("change", (e) => {
  if (e.target.type !== "checkbox") return;
  const id = e.target.closest(".todo-item").dataset.id;
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.done = e.target.checked;
    saveTodos();
    render();
  }
});

list.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete")) return;
  const id = e.target.closest(".todo-item").dataset.id;
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  render();
});

render();
