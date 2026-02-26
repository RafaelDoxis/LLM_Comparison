# TodoList Test Plan

## Application Overview

The TodoList is a single-page Vue component that allows users to add, complete, and delete todo items. It renders a text input and an "Add" button to create new todos, a list of existing todos each with a checkbox and delete button, and an empty-state message when no todos exist. Input is trimmed before adding, and adding a todo clears the input field.

## Test Scenarios

### 1. Adding Todos

**Seed:** `e2e/seed.spec.ts`

#### 1.1. Add a todo by clicking the Add button

**File:** `e2e/todo-list/add-todo-button.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads and shows the 'Todo List' heading, an empty text input, and the empty-state message 'No todos yet. Add one above!'
  2. Click the 'Add a new todo...' text input and type 'Buy groceries'
    - expect: The input field shows the text 'Buy groceries'
  3. Click the 'Add' button
    - expect: A new list item appears containing the text 'Buy groceries'
    - expect: The input field is cleared and empty
    - expect: The empty-state message is no longer visible
    - expect: The new list item contains a checkbox (unchecked) and a delete button '×'

#### 1.2. Add a todo by pressing the Enter key

**File:** `e2e/todo-list/add-todo-enter.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with an empty input and no todo items
  2. Click the text input and type 'Walk the dog'
    - expect: The input field shows 'Walk the dog'
  3. Press the Enter key
    - expect: A new list item 'Walk the dog' appears in the list
    - expect: The input field is cleared

#### 1.3. Add multiple todos

**File:** `e2e/todo-list/add-multiple-todos.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Type 'First task' in the input and click 'Add'
    - expect: A list item 'First task' appears
  3. Type 'Second task' in the input and press Enter
    - expect: A list item 'Second task' appears below 'First task'
  4. Type 'Third task' in the input and click 'Add'
    - expect: A list item 'Third task' appears below 'Second task'
    - expect: The list contains exactly three items in insertion order: 'First task', 'Second task', 'Third task'

### 2. Input Validation

**Seed:** `e2e/seed.spec.ts`

#### 2.1. Does not add a todo when the input is empty

**File:** `e2e/todo-list/validation-empty-input.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items and the empty-state message visible
  2. Click the 'Add' button without typing anything in the input
    - expect: No todo item is added to the list
    - expect: The empty-state message 'No todos yet. Add one above!' remains visible
  3. Press the Enter key while the input is focused and empty
    - expect: No todo item is added to the list
    - expect: The empty-state message remains visible

#### 2.2. Does not add a todo for whitespace-only input

**File:** `e2e/todo-list/validation-whitespace-input.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Type '   ' (three spaces) into the input field and click 'Add'
    - expect: No todo item is added to the list
    - expect: The empty-state message remains visible

### 3. Completing Todos

**Seed:** `e2e/seed.spec.ts`

#### 3.1. Mark a todo as completed

**File:** `e2e/todo-list/complete-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add a todo with the text 'Read a book'
    - expect: The todo 'Read a book' appears with an unchecked checkbox and no strikethrough styling
  3. Click the checkbox next to 'Read a book'
    - expect: The checkbox becomes checked
    - expect: The todo text 'Read a book' has a line-through (strikethrough) style applied
    - expect: The todo text appears visually dimmed / lower opacity

#### 3.2. Unmark a completed todo

**File:** `e2e/todo-list/uncomplete-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add a todo with the text 'Write tests' and click its checkbox to mark it completed
    - expect: The todo is in completed state with strikethrough text and checked checkbox
  3. Click the checkbox next to 'Write tests' again to uncheck it
    - expect: The checkbox becomes unchecked
    - expect: The strikethrough styling is removed from the todo text
    - expect: The todo text returns to its normal appearance

#### 3.3. Complete one todo without affecting others

**File:** `e2e/todo-list/complete-one-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add three todos: 'Task A', 'Task B', 'Task C'
    - expect: All three todos are listed unchecked
  3. Check the checkbox for 'Task B'
    - expect: 'Task B' is marked as completed with strikethrough styling
    - expect: 'Task A' and 'Task C' remain unchecked with normal styling

### 4. Deleting Todos

**Seed:** `e2e/seed.spec.ts`

#### 4.1. Delete a single todo

**File:** `e2e/todo-list/delete-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add a todo with the text 'Clean the house'
    - expect: The todo 'Clean the house' appears in the list
  3. Click the '×' delete button on the 'Clean the house' todo item
    - expect: The todo item 'Clean the house' is removed from the list
    - expect: The empty-state message 'No todos yet. Add one above!' reappears

#### 4.2. Delete a completed todo

**File:** `e2e/todo-list/delete-completed-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add the todo 'Finished task' and check its checkbox
    - expect: The todo is in completed state
  3. Click the '×' button on 'Finished task'
    - expect: The completed todo is removed from the list
    - expect: The empty-state message reappears

#### 4.3. Delete one of several todos without affecting others

**File:** `e2e/todo-list/delete-one-of-many.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add three todos: 'Keep me 1', 'Delete me', 'Keep me 2'
    - expect: All three todos are visible in the list
  3. Click the '×' delete button on the 'Delete me' todo
    - expect: The 'Delete me' todo is removed
    - expect: 'Keep me 1' and 'Keep me 2' remain in the list and are unchanged
    - expect: The empty-state message is not shown

#### 4.4. Delete all todos one by one until the list is empty

**File:** `e2e/todo-list/delete-all-todos.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173 and add two todos: 'Todo 1' and 'Todo 2'
    - expect: Both todos are visible
  2. Click the '×' button on 'Todo 1'
    - expect: Only 'Todo 2' remains in the list; the empty-state message is not shown
  3. Click the '×' button on 'Todo 2'
    - expect: The list is empty
    - expect: The empty-state message 'No todos yet. Add one above!' is displayed

### 5. Empty State

**Seed:** `e2e/seed.spec.ts`

#### 5.1. Empty state is visible on initial page load

**File:** `e2e/todo-list/empty-state-initial.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The empty-state message 'No todos yet. Add one above!' is visible
    - expect: The todo list contains zero items

#### 5.2. Empty state hides when a todo is added and reappears when all todos are deleted

**File:** `e2e/todo-list/empty-state-toggle.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: Empty-state message is visible
  2. Add a todo 'Temporary task'
    - expect: The empty-state message is hidden
  3. Click the '×' delete button on 'Temporary task'
    - expect: The empty-state message reappears
