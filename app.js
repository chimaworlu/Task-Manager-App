const state = {
  tasks: [],
  nextId: 1,
};

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  state.tasks.push({ id: state.nextId++, text: trimmed, completed: false });
  render();
}

function toggleTask(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (task) task.completed = !task.completed;
  render();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter((t) => t.id !== id);
  render();
}

function render() {
  const list = document.getElementById('taskList');
  const counter = document.getElementById('counter');
  const input = document.getElementById('taskInput');
  const total = state.tasks.length;
  const completed = state.tasks.filter((t) => t.completed).length;
  counter.textContent = `${completed} / ${total} tasks completed`;
  list.innerHTML = state.tasks
    .map(
      (task) => `
    <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
      <input type="checkbox" class="task-check" ${task.completed ? 'checked' : ''} />
      <span class="task-text">${escapeHtml(task.text)}</span>
      <button class="delete-btn">&times;</button>
    </li>`
    )
    .join('');

  list.querySelectorAll('.task-check').forEach((cb, i) => {
    cb.addEventListener('change', () => toggleTask(state.tasks[i].id));
  });
  list.querySelectorAll('.delete-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => deleteTask(state.tasks[i].id));
  });

  input.value = '';
  input.focus();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');

  addBtn.addEventListener('click', () => addTask(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask(input.value);
  });

  input.focus();
});
