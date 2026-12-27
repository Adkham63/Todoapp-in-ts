"use strict";
let todos = [];
let nextId = 1;
const input = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const list = document.querySelector("#todoList");
function addTodo(task) {
    if (task.trim() === "")
        return;
    todos.push({ id: nextId++, task, done: false });
    render();
}
function toggleTodo(id) {
    const todo = todos.find((t) => t.id === id);
    if (todo)
        todo.done = !todo.done;
    render();
}
function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    render();
}
function render() {
    if (!list)
        return;
    list.innerHTML = "";
    for (const todo of todos) {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.done;
        checkbox.addEventListener("change", () => toggleTodo(todo.id));
        const span = document.createElement("span");
        span.textContent = todo.task;
        span.style.textDecoration = todo.done ? "line-through" : "none";
        span.style.margin = "0 10px";
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));
        li.append(checkbox, span, deleteBtn);
        list.appendChild(li);
    }
}
addButton?.addEventListener("click", () => {
    if (input) {
        addTodo(input.value);
        input.value = "";
    }
});
input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input) {
        addTodo(input.value);
        input.value = "";
    }
});
