# DWEBC-10469 – Full-featured TodoList

## Application Overview

The TodoList is a full-featured Vue component rendered on the application homepage (http://localhost:5173). It allows users to add, complete, and delete todo items. According to Jira ticket DWEBC-10469 the component must satisfy three key requirements beyond basic CRUD: (1) todos must persist across browser sessions via localStorage, (2) duplicate todos (same text) must not be allowed, and (3) checking a todo must move it visibly into a separate "Completed" section rather than simply applying a strikethrough in the same list. The UI consists of a heading "Todo List", a text input with placeholder "Add a new todo...", an "Add" button, an active-items list, a completed-items section, and an empty-state message when no active items exist.

## Test Scenarios

### 1. Adding Todos

**Seed:** `e2e/seed.spec.ts`

#### 1.1. Add a todo by clicking the Add button

**File:** `e2e/todo-list/add-todo-button.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads and shows the 'Todo List' heading
    - expect: The text input is empty and the 'Add' button is visible
    - expect: The empty-state message 'No todos yet. Add one above!' is visible
  2. Click the 'Add a new todo...' text input and type 'Buy groceries'
    - expect: The input field shows the text 'Buy groceries'
  3. Click the 'Add' button
    - expect: A new item 'Buy groceries' appears in the active todos section
    - expect: The input field is cleared and empty
    - expect: The empty-state message is no longer visible
    - expect: The item has an unchecked checkbox and a delete button '×'

#### 1.2. Add a todo by pressing the Enter key

**File:** `e2e/todo-list/add-todo-enter.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with an empty input and no todo items
  2. Click the text input, type 'Walk the dog', then press the Enter key
    - expect: A new item 'Walk the dog' appears in the active todos section
    - expect: The input field is cleared after submission

#### 1.3. Add multiple todos in sequence

**File:** `e2e/todo-list/add-multiple-todos.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Type 'First task' in the input and click 'Add'
    - expect: A list item 'First task' appears in the active section
  3. Type 'Second task' in the input and press Enter
    - expect: A list item 'Second task' appears below 'First task'
  4. Type 'Third task' in the input and click 'Add'
    - expect: A list item 'Third task' appears below 'Second task'
    - expect: The active list contains exactly three items in insertion order: 'First task', 'Second task', 'Third task'

### 2. Input Validation

**Seed:** `e2e/seed.spec.ts`

#### 2.1. Does not add a todo when the input is empty

**File:** `e2e/todo-list/validation-empty-input.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
    - expect: The empty-state message 'No todos yet. Add one above!' is visible
  2. Click the 'Add' button without typing anything
    - expect: No todo item is added to the list
    - expect: The empty-state message remains visible
  3. Focus the input field and press the Enter key without typing
    - expect: No todo item is added to the list
    - expect: The empty-state message remains visible

#### 2.2. Does not add a todo for whitespace-only input

**File:** `e2e/todo-list/validation-whitespace-input.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Type '   ' (three spaces) into the input field and click 'Add'
    - expect: No todo item is added to the list
    - expect: The empty-state message 'No todos yet. Add one above!' remains visible

### 3. Duplicate Prevention

**Seed:** `e2e/seed.spec.ts`

#### 3.1. Does not add a todo with text identical to an existing active todo

**File:** `e2e/todo-list/duplicate-active-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Type 'Buy groceries' in the input and click 'Add'
    - expect: The item 'Buy groceries' appears in the active todos list
  3. Type 'Buy groceries' (exact same text) in the input and click 'Add'
    - expect: No second 'Buy groceries' item is added to the active list
    - expect: The list still contains exactly one 'Buy groceries' item
    - expect: An error message or visual indication is shown to the user explaining the duplicate is not allowed

#### 3.2. Does not add a todo when text matches a completed todo

**File:** `e2e/todo-list/duplicate-completed-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add the todo 'Buy groceries' and then check its checkbox to mark it completed
    - expect: 'Buy groceries' moves into the completed section
  3. Type 'Buy groceries' in the input and click 'Add'
    - expect: No new 'Buy groceries' item is added to the active list
    - expect: An error message or visual indicator informs the user that a todo with this text already exists

#### 3.3. Allows adding a todo after the duplicate has been deleted

**File:** `e2e/todo-list/add-after-duplicate-deleted.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add the todo 'Clean dishes', then delete it using the '×' button
    - expect: The 'Clean dishes' item is removed; the empty-state message is visible
  3. Type 'Clean dishes' in the input and click 'Add'
    - expect: A new 'Clean dishes' item is successfully added to the active list
    - expect: The empty-state message is no longer visible

### 4. Completing Todos – Visual Separation

**Seed:** `e2e/seed.spec.ts`

#### 4.1. Checking a todo moves it to the Completed section

**File:** `e2e/todo-list/complete-todo-moves.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add the todo 'Read a book'
    - expect: 'Read a book' appears in the active todos section with an unchecked checkbox
  3. Click the checkbox next to 'Read a book'
    - expect: 'Read a book' is no longer visible in the active todos section
    - expect: 'Read a book' appears in a separate completed section (e.g., under a 'Completed' heading)
    - expect: The completed item's checkbox is checked
    - expect: The empty-state message 'No todos yet. Add one above!' is visible in the active section

#### 4.2. Unchecking a completed todo moves it back to the active section

**File:** `e2e/todo-list/uncomplete-todo-moves-back.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add 'Write tests' and mark it completed via its checkbox
    - expect: 'Write tests' appears in the completed section; the active section shows the empty-state message
  3. Click the checkbox of 'Write tests' in the completed section to uncheck it
    - expect: 'Write tests' is removed from the completed section
    - expect: 'Write tests' reappears in the active todos section with an unchecked checkbox
    - expect: The empty-state message is no longer shown

#### 4.3. Completing one todo does not affect other active todos

**File:** `e2e/todo-list/complete-one-of-many.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add three todos: 'Task A', 'Task B', 'Task C'
    - expect: All three todos are in the active section with unchecked checkboxes
  3. Click the checkbox for 'Task B'
    - expect: 'Task B' moves from the active section to the completed section
    - expect: 'Task A' and 'Task C' remain in the active section, unchanged and unchecked

#### 4.4. Completed section heading is not shown when there are no completed todos

**File:** `e2e/todo-list/completed-section-visibility.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items and no completed section heading is visible
  2. Add the todo 'Sample task'
    - expect: The active section shows 'Sample task'; the completed section heading is not visible
  3. Check the checkbox for 'Sample task'
    - expect: The completed section heading becomes visible
    - expect: 'Sample task' appears within the completed section
  4. Delete 'Sample task' from the completed section
    - expect: The completed section heading is hidden again; the empty-state message for the active section is visible

### 5. Deleting Todos

**Seed:** `e2e/seed.spec.ts`

#### 5.1. Delete a single active todo

**File:** `e2e/todo-list/delete-active-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add the todo 'Clean the house'
    - expect: 'Clean the house' appears in the active list
  3. Click the '×' delete button next to 'Clean the house'
    - expect: The item 'Clean the house' is removed from the list
    - expect: The empty-state message 'No todos yet. Add one above!' reappears

#### 5.2. Delete a completed todo from the completed section

**File:** `e2e/todo-list/delete-completed-todo.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add the todo 'Finished task' and mark it completed
    - expect: 'Finished task' is in the completed section
  3. Click the '×' button on 'Finished task' in the completed section
    - expect: The completed item 'Finished task' is removed
    - expect: The completed section heading is hidden
    - expect: The empty-state message for the active section is visible

#### 5.3. Delete one of several todos without affecting others

**File:** `e2e/todo-list/delete-one-of-many.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add three todos: 'Keep me 1', 'Delete me', 'Keep me 2'
    - expect: All three todos are visible in the active list
  3. Click the '×' delete button on 'Delete me'
    - expect: 'Delete me' is removed from the active list
    - expect: 'Keep me 1' and 'Keep me 2' remain in the list and are unchanged
    - expect: The empty-state message is not shown

#### 5.4. Delete all todos one by one until the list is empty

**File:** `e2e/todo-list/delete-all-todos.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173 and add two todos: 'Todo 1' and 'Todo 2'
    - expect: Both todos are visible in the active section
  2. Click the '×' button on 'Todo 1'
    - expect: Only 'Todo 2' remains in the active list
    - expect: The empty-state message is not shown
  3. Click the '×' button on 'Todo 2'
    - expect: The active list is empty
    - expect: The empty-state message 'No todos yet. Add one above!' is displayed

### 6. Session Persistence

**Seed:** `e2e/seed.spec.ts`

#### 6.1. Active todos persist after page reload

**File:** `e2e/todo-list/persistence-active.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add two todos: 'Persisted task 1' and 'Persisted task 2'
    - expect: Both todos appear in the active section
  3. Reload the page (F5 / hard reload)
    - expect: 'Persisted task 1' and 'Persisted task 2' are both still visible in the active section after reload
    - expect: No data is lost after reload

#### 6.2. Completed state persists after page reload

**File:** `e2e/todo-list/persistence-completed-state.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add 'Task A' and 'Task B', then mark 'Task B' as completed
    - expect: 'Task A' is in the active section
    - expect: 'Task B' is in the completed section
  3. Reload the page
    - expect: 'Task A' is still in the active section after reload
    - expect: 'Task B' is still in the completed section after reload
    - expect: The completed/active placement matches the state before reload

#### 6.3. Deleted todos do not reappear after page reload

**File:** `e2e/todo-list/persistence-delete.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with no todo items
  2. Add 'Ephemeral task', then delete it with the '×' button
    - expect: The item is removed; the empty-state message is shown
  3. Reload the page
    - expect: 'Ephemeral task' does not reappear after reload
    - expect: The empty-state message remains visible

#### 6.4. Todos persist across a full browser session close-and-reopen (localStorage)

**File:** `e2e/todo-list/persistence-new-session.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173 and add the todo 'Survive close'
    - expect: 'Survive close' appears in the active list
  2. Close the browser tab and open a new one, then navigate back to http://localhost:5173
    - expect: 'Survive close' is still visible in the active section
    - expect: The data was persisted via localStorage across the session boundary

### 7. Empty State

**Seed:** `e2e/seed.spec.ts`

#### 7.1. Empty state is visible on initial page load with no stored todos

**File:** `e2e/todo-list/empty-state-initial.spec.ts`

**Steps:**
  1. Clear localStorage and navigate to http://localhost:5173
    - expect: The empty-state message 'No todos yet. Add one above!' is visible
    - expect: The active todo list contains zero items

#### 7.2. Empty state hides when a todo is added and reappears when all todos are deleted

**File:** `e2e/todo-list/empty-state-toggle.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The empty-state message is visible
  2. Add the todo 'Temporary task'
    - expect: The empty-state message is hidden
  3. Click the '×' delete button on 'Temporary task'
    - expect: The empty-state message reappears

#### 7.3. Empty state appears in the active section after all todos are moved to completed

**File:** `e2e/todo-list/empty-state-all-completed.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173 and add 'Only task'
    - expect: 'Only task' is in the active section; no empty-state message is visible
  2. Mark 'Only task' as completed via its checkbox
    - expect: 'Only task' moves to the completed section
    - expect: The empty-state message 'No todos yet. Add one above!' is shown in the active section
