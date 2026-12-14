const STORAGE_KEY = "tasks";
const initialTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.querySelector("#to-do__item-template");

function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY);
  return savedTasks === null ? initialTasks : JSON.parse(savedTasks);
}

function createItem(item) {
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  let taskText = item;
  textElement.textContent = taskText;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveTasks();
  });

  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    saveTasks();
  });

  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.removeAttribute("contenteditable");
    taskText = textElement.textContent.trim() || taskText;
    textElement.textContent = taskText;
    saveTasks();
  });

  return clone;
}

function getTasksFromDOM() {
  const taskTextElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  taskTextElements.forEach((element) => {
    tasks.push(element.textContent);
  });

  return tasks;
}

function saveTasks() {
  const tasks = getTasksFromDOM();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = inputElement.value.trim();
  if (!item) return;

  listElement.prepend(createItem(item));
  saveTasks();
  inputElement.value = "";
});

loadTasks().forEach((item) => {
  listElement.append(createItem(item));
});