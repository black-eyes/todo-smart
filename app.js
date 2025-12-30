// Données
var tasks = [];
var currentFilter = "all";

// DOM
var taskInput = document.querySelector("#taskInput");
var addBtn = document.querySelector("#addBtn");
var taskList = document.querySelector("#taskList");
var counter = document.querySelector("#counter");
var filterBtns = document.querySelectorAll(".filter-btn");
var clearDoneBtn = document.querySelector("#clearDoneBtn");
var clearAllBtn = document.querySelector("#clearAllBtn");

// LocalStorage
var STORAGE_KEY = "todo_smart_tasks_v1";

function save() {
  var donnees = JSON.stringify(tasks);
  localStorage.setItem(STORAGE_KEY, donnees);
}

function load() {
  var donnees = localStorage.getItem(STORAGE_KEY);
  if (donnees) {
    try {
      tasks = JSON.parse(donnees);
    } catch (erreur) {
      console.error("Erreur de chargement:", erreur);
      tasks = [];
    }
  } else {
    tasks = [];
  }
}

function getVisibleTasks() {
  var resultat = [];
  for (var i = 0; i < tasks.length; i++) {
    var task = tasks[i];
    if (currentFilter === "all") {
      resultat.push(task);
    } else if (currentFilter === "active" && task.done === false) {
      resultat.push(task);
    } else if (currentFilter === "done" && task.done === true) {
      resultat.push(task);
    }
  }
  return resultat;
}

function updateCounter() {
  var nombreRestantes = 0;
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].done === false) {
      nombreRestantes++;
    }
  }
  counter.textContent = nombreRestantes + " restantes";
}

function createTaskElement(task) {
  var li = document.createElement("li");
  li.className = task.done ? "item done" : "item";
  
  var checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.onclick = function() {
    toggleTask(task.id);
  };
  
  var span = document.createElement("span");
  span.className = "text";
  span.textContent = task.text;
  
  var spacer = document.createElement("div");
  spacer.className = "spacer";
  
  var deleteBtn = document.createElement("button");
  deleteBtn.className = "icon-btn";
  deleteBtn.textContent = "Supprimer";
  deleteBtn.onclick = function() {
    deleteTask(task.id);
  };
  
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(spacer);
  li.appendChild(deleteBtn);
  
  return li;
}

function render() {
  taskList.innerHTML = "";
  var visibleTasks = getVisibleTasks();
  for (var i = 0; i < visibleTasks.length; i++) {
    var element = createTaskElement(visibleTasks[i]);
    taskList.appendChild(element);
  }
  updateCounter();
}

function addTask(text) {
  var trimmedText = text.trim();
  if (trimmedText === "") {
    return;
  }
  
  var newTask = {
    id: Date.now().toString(),
    text: trimmedText,
    done: false
  };
  
  tasks.push(newTask);
  save();
  render();
}

function toggleTask(id) {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].done = !tasks[i].done;
      break;
    }
  }
  save();
  render();
}

function deleteTask(id) {
  var newTasks = [];
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      newTasks.push(tasks[i]);
    }
  }
  tasks = newTasks;
  save();
  render();
}

function setActiveFilterButton(activeBtn) {
  for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].classList.remove("is-active");
  }
  activeBtn.classList.add("is-active");
}

// Events
addBtn.addEventListener("click", function() {
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

taskInput.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    addTask(taskInput.value);
    taskInput.value = "";
  }
});

for (var i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function() {
    currentFilter = this.dataset.filter;
    setActiveFilterButton(this);
    render();
  });
}

clearDoneBtn.addEventListener("click", function() {
  var newTasks = [];
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].done === false) {
      newTasks.push(tasks[i]);
    }
  }
  tasks = newTasks;
  save();
  render();
});

clearAllBtn.addEventListener("click", function() {
  tasks = [];
  save();
  render();
});

// Init
load();
render();