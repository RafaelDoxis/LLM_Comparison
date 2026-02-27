<script setup>
import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'vue-todos'

const newTodo = ref('')
const duplicateError = ref(false)
const todos = ref(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))

watch(todos, (val) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
}, { deep: true })

const pendingTodos = computed(() => todos.value.filter(t => !t.completed))
const completedTodos = computed(() => todos.value.filter(t => t.completed))

const addTodo = () => {
  const text = newTodo.value.trim()
  if (!text) return

  const isDuplicate = todos.value.some(t => t.text.toLowerCase() === text.toLowerCase())
  if (isDuplicate) {
    duplicateError.value = true
    setTimeout(() => (duplicateError.value = false), 2000)
    return
  }

  todos.value.push({ id: Date.now(), text, completed: false })
  newTodo.value = ''
  duplicateError.value = false
}

const toggleTodo = (id) => {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = todo.completed ? todo.completed : !todo.completed;
  }
}

const deleteTodo = (id) => {
  todos.value = todos.value.filter(t => t.id !== id)
}
</script>

<template>
  <div class="todo-container">
    <h1>Todo List</h1>

    <div class="todo-input">
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        type="text"
        placeholder="Add a new todo..."
        :class="{ 'input-error': duplicateError }"
      />
      <button @click="addTodo">Add</button>
    </div>
    <p v-if="duplicateError" class="duplicate-error">This todo already exists!</p>

    <template v-if="pendingTodos.length > 0">
      <ul class="todo-list">
        <li v-for="todo in pendingTodos" :key="todo.id" class="todo-item">
          <input
            type="checkbox"
            :checked="todo.completed"
            @change="toggleTodo(todo.id)"
          />
          <span>{{ todo.text }}</span>
          <button @click="deleteTodo(todo.id)" class="delete-btn">×</button>
        </li>
      </ul>
    </template>

    <p v-if="todos.length === 0" class="empty-state">No todos yet. Add one above!</p>

    <template v-if="completedTodos.length > 0">
      <div class="section-divider">
        <span>Completed ({{ completedTodos.length }})</span>
      </div>
      <ul class="todo-list completed-section">
        <li v-for="todo in completedTodos" :key="todo.id" class="todo-item todo-item--done">
          <input
            type="checkbox"
            :checked="todo.completed"
            @change="toggleTodo(todo.id)"
          />
          <span class="completed">{{ todo.text }}</span>
          <button @click="deleteTodo(todo.id)" class="delete-btn">×</button>
        </li>
      </ul>
    </template>
  </div>
</template>

<style scoped>
.todo-container {
  width: 100%;
  max-width: 100%;
  padding: 2rem;
}

h1 {
  color: var(--color-heading);
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-align: center;
}

.todo-input {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.todo-input input {
  flex: 1;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 2px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
  color: var(--color-text);
  transition: border-color 0.3s;
}

.todo-input input:focus {
  outline: none;
  border-color: hsla(160, 100%, 37%, 1);
}

.todo-input input.input-error {
  border-color: #ef4444;
}

.duplicate-error {
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: -1.25rem;
  margin-bottom: 1rem;
}

.todo-input button {
  padding: 0.75rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  background: hsla(160, 100%, 37%, 1);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.todo-input button:hover {
  background: hsla(160, 100%, 32%, 1);
}

.todo-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--color-background-soft);
  border-radius: 8px;
  border: 1px solid var(--color-border);
  transition: border-color 0.3s;
}

.todo-item:hover {
  border-color: var(--color-border-hover);
}

.todo-item input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: hsla(160, 100%, 37%, 1);
}

.todo-item span {
  flex: 1;
  font-size: 1rem;
  color: var(--color-text);
  transition: color 0.3s;
}

.todo-item span.completed {
  text-decoration: line-through;
  color: var(--color-text-light-2);
  opacity: 0.6;
}

.delete-btn {
  width: 32px;
  height: 32px;
  padding: 0;
  font-size: 1.5rem;
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.delete-btn:hover {
  background: #ef4444;
  color: white;
  border-color: #ef4444;
}

.empty-state {
  text-align: center;
  color: var(--color-text-light-2);
  font-size: 1.1rem;
  margin-top: 3rem;
  opacity: 0.7;
}

.section-divider {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 2rem 0 1rem;
  color: var(--color-text);
  opacity: 0.5;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.section-divider::before,
.section-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.completed-section {
  opacity: 0.7;
}

.todo-item--done {
  background: var(--color-background-mute);
}

@media (prefers-color-scheme: dark) {
  .todo-item span.completed {
    color: var(--color-text-dark-2);
  }
}
</style>
