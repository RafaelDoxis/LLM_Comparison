<script setup>
import { ref } from 'vue'

const newTodo = ref('')
const todos = ref([])

const addTodo = () => {
  if (newTodo.value.trim()) {
    todos.value.push({
      id: Date.now(),
      text: newTodo.value,
      completed: false
    })
    newTodo.value = ''
  }
}

const toggleTodo = (id) => {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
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
      />
      <button @click="addTodo">Add</button>
    </div>

    <ul class="todo-list">
      <li v-for="todo in todos" :key="todo.id" class="todo-item">
        <input 
          type="checkbox" 
          :checked="todo.completed"
          @change="toggleTodo(todo.id)"
        />
        <span :class="{ completed: todo.completed }">{{ todo.text }}</span>
        <button @click="deleteTodo(todo.id)" class="delete-btn">×</button>
      </li>
    </ul>

    <p v-if="todos.length === 0" class="empty-state">No todos yet. Add one above!</p>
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

@media (prefers-color-scheme: dark) {
  .todo-item span.completed {
    color: var(--color-text-dark-2);
  }
}
</style>
