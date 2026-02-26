# TodoList Test Plan

## Application Overview

Test plan for the Vue TodoList component on a blank/fresh app state. Scenarios cover core CRUD behavior, keyboard interaction, validation, visual completion state, and edge behaviors observed in implementation (duplicates allowed, whitespace retention for non-empty values).

## Test Scenarios

### 1. TodoList Core Flows

**Seed:** `e2e/seed.spec.ts`

#### 1.1. Initial render shows empty state and input controls

**File:** `e2e/todolist/initial-render.spec.ts`

**Steps:**
  1. Open the app at the default route in a fresh session.
    - expect: The page displays a heading 'Todo List'.
    - expect: A text input with placeholder 'Add a new todo...' is visible.
    - expect: An 'Add' button is visible and enabled.
    - expect: The empty-state text 'No todos yet. Add one above!' is visible.
    - expect: No todo list items are present.

#### 1.2. Add a todo using Add button

**File:** `e2e/todolist/add-via-button.spec.ts`

**Steps:**
  1. Type 'Buy milk' in the todo input and click the 'Add' button.
    - expect: One todo list item is created with text 'Buy milk'.
    - expect: The new item includes an unchecked checkbox.
    - expect: The new item includes a delete button labeled '×'.
    - expect: The empty-state text is no longer visible.
    - expect: The input is cleared after successful add.

#### 1.3. Add a todo using Enter key

**File:** `e2e/todolist/add-via-enter.spec.ts`

**Steps:**
  1. Type 'Pay bills' in the todo input and press Enter.
    - expect: One todo list item is created with text 'Pay bills'.
    - expect: The item appears without requiring mouse click on 'Add'.
    - expect: The input is cleared after successful add.

#### 1.4. Reject whitespace-only todo input

**File:** `e2e/todolist/whitespace-validation.spec.ts`

**Steps:**
  1. Type three spaces in the input and click 'Add'.
    - expect: No new todo list item is created.
    - expect: The empty-state message remains visible when list is otherwise empty.
    - expect: No error dialog appears.
    - expect: The input value remains unchanged after rejected submission.

#### 1.5. Toggle completion state on and off

**File:** `e2e/todolist/toggle-completion.spec.ts`

**Steps:**
  1. Create one todo named 'Read docs'.
    - expect: The item appears unchecked and without completed styling.
  2. Click the todo checkbox once.
    - expect: The checkbox becomes checked.
    - expect: The todo text receives completed styling (line-through).
  3. Click the same checkbox again.
    - expect: The checkbox becomes unchecked.
    - expect: Completed styling is removed from the todo text.

#### 1.6. Delete one todo from a multi-item list

**File:** `e2e/todolist/delete-single-item.spec.ts`

**Steps:**
  1. Create three todos: 'Task A', 'Task B', and 'Task C'.
    - expect: All three todos are visible in the list.
  2. Click delete '×' on 'Task B'.
    - expect: 'Task B' is removed from the list.
    - expect: 'Task A' and 'Task C' remain visible and unchanged.
    - expect: The empty-state message is not shown because items remain.

#### 1.7. Delete last remaining todo restores empty state

**File:** `e2e/todolist/delete-last-item.spec.ts`

**Steps:**
  1. Create one todo named 'Only item'.
    - expect: The list shows one item.
    - expect: Empty-state text is hidden.
  2. Click delete '×' on 'Only item'.
    - expect: No todo items remain.
    - expect: The empty-state text 'No todos yet. Add one above!' is visible again.

#### 1.8. Allow duplicate todo text entries

**File:** `e2e/todolist/duplicate-items.spec.ts`

**Steps:**
  1. Add todo text 'Buy milk' twice in succession.
    - expect: Two separate list items with text 'Buy milk' are visible.
    - expect: Each duplicate has its own checkbox and delete control.
    - expect: No de-duplication or merge occurs.

#### 1.9. Preserve leading/trailing whitespace for non-empty todo

**File:** `e2e/todolist/whitespace-preservation.spec.ts`

**Steps:**
  1. Type '  plan trip  ' and submit with Enter.
    - expect: A new todo item is created (submission is accepted).
    - expect: The stored/displayed text preserves leading and trailing spaces.
    - expect: The input clears after successful add.
