const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const remainingCount = document.querySelector("#remainingCount");
const taskMessage = document.querySelector("#taskMessage");
const emptyMessage = document.querySelector("#emptyMessage");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = JSON.parse(localStorage.getItem("malek-todo-tasks") || "[]");
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("malek-todo-tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.replaceChildren();
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "done") return task.completed;
    return true;
  });

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Marquer ${task.text} comme terminée`);
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit";
    editButton.textContent = "Modifier";
    editButton.addEventListener("click", () => {
      const updatedText = prompt("Modifier la tâche :", task.text);
      if (updatedText === null) return;
      if (!updatedText.trim()) {
        alert("Le texte ne peut pas être vide.");
        return;
      }
      task.text = updatedText.trim();
      saveTasks();
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete";
    deleteButton.textContent = "Supprimer";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((entry) => entry.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, text, editButton, deleteButton);
    taskList.append(item);
  });

  const remaining = tasks.filter((task) => !task.completed).length;
  remainingCount.textContent = `${remaining} tâche(s) restante(s)`;
  emptyMessage.hidden = visibleTasks.length > 0;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskMessage.textContent = "Veuillez saisir une tâche avant de l’ajouter.";
    taskMessage.className = "message error";
    taskInput.focus();
    return;
  }
  tasks.push({ id: Date.now(), text, completed: false });
  taskInput.value = "";
  taskMessage.textContent = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((entry) => entry.classList.toggle("active", entry === button));
    renderTasks();
  });
});

renderTasks();
