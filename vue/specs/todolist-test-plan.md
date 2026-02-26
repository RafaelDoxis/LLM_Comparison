# TodoList Test Plan

## Application Overview

The TodoList is a single-page Vue application at http://localhost:5173 that allows users to add, complete, and delete todo items. The interface consists of a heading ("Todo List"), a text input with placeholder "Add a new todo..." and an "Add" button, a list of todo items (each with a checkbox, text label, and × delete button), and an empty state message ("No todos yet. Add one above!"). Todos can be added via the Add button or Enter key. Empty and whitespace-only inputs are rejected. Checkboxes toggle completed state (strikethrough styling). The × button deletes individual todos.

## Test Scenarios

### 1. Initial State

**Seed:** `e2e/seed.spec.ts`

#### 1.1. Page loads with empty state

**File:** `tests/initial-state/page-loads-empty.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The heading 'Todo List' is visible and centered
    - expect: A text input with placeholder 'Add a new todo...' is displayed
    - expect: An 'Add' button is displayed next to the input
    - expect: The todo list is empty (no list items visible)
    - expect: The empty state message 'No todos yet. Add one above!' is displayed
    - expect: The input field is empty

### 2. Adding Todos

**Seed:** `e2e/seed.spec.ts`

#### 2.1. Add a todo via Add button

**File:** `tests/adding-todos/add-via-button.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Click the text input field and type 'Buy groceries'
    - expect: The text 'Buy groceries' appears in the input field
  3. Click the 'Add' button
    - expect: A new todo item appears in the list with the text 'Buy groceries'
    - expect: The todo item has an unchecked checkbox
    - expect: The todo item has a '×' delete button
    - expect: The text input is cleared after adding
    - expect: The empty state message 'No todos yet. Add one above!' is no longer visible

#### 2.2. Add a todo via Enter key

**File:** `tests/adding-todos/add-via-enter.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Click the text input and type 'Walk the dog'
    - expect: The text 'Walk the dog' appears in the input field
  3. Press the Enter key
    - expect: A new todo item 'Walk the dog' appears in the list with an unchecked checkbox and a '×' delete button
    - expect: The text input is cleared
    - expect: The empty state message is no longer visible

#### 2.3. Add multiple todos in order

**File:** `tests/adding-todos/add-multiple.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'First task' via the Add button
    - expect: 'First task' appears as the first item in the list
  3. Add a todo 'Second task' via Enter key
    - expect: 'Second task' appears below 'First task' in the list
  4. Add a todo 'Third task'
    - expect: Three todo items are visible in the list in order: 'First task', 'Second task', 'Third task'
    - expect: Each item has its own checkbox and delete button
    - expect: The empty state message is not visible

#### 2.4. Input field clears after adding a todo

**File:** `tests/adding-todos/input-clears.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Type 'New task' in the input field and click 'Add'
    - expect: The todo is added to the list
    - expect: The input field is empty
    - expect: The placeholder text 'Add a new todo...' is visible in the input

### 3. Input Validation

**Seed:** `e2e/seed.spec.ts`

#### 3.1. Prevent adding empty todo via Add button

**File:** `tests/input-validation/empty-add-button.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Leave the text input empty and click the 'Add' button
    - expect: No todo item is added to the list
    - expect: The empty state message 'No todos yet. Add one above!' remains visible

#### 3.2. Prevent adding empty todo via Enter key

**File:** `tests/input-validation/empty-enter-key.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Click the text input (leaving it empty) and press the Enter key
    - expect: No todo item is added to the list
    - expect: The empty state message remains visible

#### 3.3. Prevent adding whitespace-only todo

**File:** `tests/input-validation/whitespace-only.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Type '   ' (only spaces) in the input field and click the 'Add' button
    - expect: No todo item is added to the list
    - expect: The empty state message 'No todos yet. Add one above!' remains visible

#### 3.4. Add todo with special characters

**File:** `tests/input-validation/special-characters.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Type 'Buy milk & eggs <today> "urgent"' in the input and click 'Add'
    - expect: The todo item is displayed with the full text including all special characters: 'Buy milk & eggs <today> "urgent"'
    - expect: No HTML injection or rendering issues

#### 3.5. Add todo with very long text

**File:** `tests/input-validation/long-text.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Type a very long string (500+ characters) in the input and click 'Add'
    - expect: The todo is added and displayed in the list
    - expect: The text does not overflow or break the layout
    - expect: The checkbox and delete button remain visible and accessible

### 4. Completing Todos

**Seed:** `e2e/seed.spec.ts`

#### 4.1. Mark a todo as completed

**File:** `tests/completing-todos/mark-completed.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Buy groceries'
    - expect: The todo appears with an unchecked checkbox
  3. Click the checkbox next to 'Buy groceries'
    - expect: The checkbox becomes checked
    - expect: The todo text 'Buy groceries' gets a strikethrough style
    - expect: The todo text appears with reduced opacity (visual indication of completion)

#### 4.2. Unmark a completed todo

**File:** `tests/completing-todos/unmark-completed.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Buy groceries' and click the checkbox to mark it as completed
    - expect: The checkbox is checked and the text has a strikethrough style
  3. Click the checkbox again to unmark the todo
    - expect: The checkbox becomes unchecked
    - expect: The strikethrough style is removed from the todo text
    - expect: The todo text returns to normal opacity

#### 4.3. Toggle multiple todos independently

**File:** `tests/completing-todos/toggle-multiple.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task A', 'Task B', and 'Task C'
    - expect: All three todos appear in the list with unchecked checkboxes
  3. Click the checkbox on 'Task A'
    - expect: 'Task A' is checked with strikethrough text; 'Task B' and 'Task C' remain unchecked
  4. Click the checkbox on 'Task C'
    - expect: 'Task A' has a checked checkbox and strikethrough text
    - expect: 'Task B' remains unchecked with normal text
    - expect: 'Task C' has a checked checkbox and strikethrough text
    - expect: Each todo's state is independent

### 5. Deleting Todos

**Seed:** `e2e/seed.spec.ts`

#### 5.1. Delete a single todo

**File:** `tests/deleting-todos/delete-single.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Walk the dog'
    - expect: The todo appears in the list
  3. Click the '×' button on the 'Walk the dog' todo item
    - expect: The 'Walk the dog' todo item is removed from the list
    - expect: The list is now empty
    - expect: The empty state message 'No todos yet. Add one above!' reappears

#### 5.2. Delete a specific todo from multiple

**File:** `tests/deleting-todos/delete-specific.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'First task', 'Second task', and 'Third task'
    - expect: All three todos appear in the list in order
  3. Click the '×' button on 'Second task'
    - expect: 'Second task' is removed from the list
    - expect: 'First task' and 'Third task' remain in the list in their original order
    - expect: The list now shows exactly 2 items

#### 5.3. Delete a completed todo

**File:** `tests/deleting-todos/delete-completed.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Finish report' and click its checkbox to mark it as completed
    - expect: The todo is checked with strikethrough text
  3. Click the '×' button on the completed 'Finish report' todo
    - expect: The todo item is removed from the list
    - expect: The empty state message reappears

#### 5.4. Delete all todos one by one restores empty state

**File:** `tests/deleting-todos/delete-all.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task A' and 'Task B'
    - expect: Both todos are visible in the list
  3. Click the '×' button on 'Task A'
    - expect: 'Task A' is removed; 'Task B' remains in the list
  4. Click the '×' button on 'Task B'
    - expect: 'Task B' is removed
    - expect: The list is empty
    - expect: The empty state message 'No todos yet. Add one above!' is displayed

### 6. Edge Cases

**Seed:** `e2e/seed.spec.ts`

#### 6.1. Rapid sequential additions

**File:** `tests/edge-cases/rapid-additions.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Rapidly add 10 todos in succession using Enter key: 'Todo 1' through 'Todo 10'
    - expect: All 10 todos appear in the list in correct order
    - expect: Each todo has its own checkbox and delete button
    - expect: No duplicate or missing items

#### 6.2. Input focus styling

**File:** `tests/edge-cases/input-focus-styling.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The input field has a default border color
  2. Click the text input field to give it focus
    - expect: The input field border changes to a green accent color (hsla(160, 100%, 37%, 1))
    - expect: The focus state is visually distinct from the default state
