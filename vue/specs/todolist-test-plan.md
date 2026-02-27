# TodoList Test Plan — DWEBC-10469

## Application Overview

The TodoList is a Vue single-page application at http://localhost:5173. The interface consists of a heading ("Todo List"), a text input with placeholder "Add a new todo..." and an "Add" button, a list of todo items (each with a checkbox, text label, and × delete button), and an empty state message ("No todos yet. Add one above!"). Todos can be added via the Add button or Enter key. Empty and whitespace-only inputs are rejected. Checkboxes toggle completed state (strikethrough styling). The × button deletes individual todos.

Per Jira ticket DWEBC-10469, three additional features are required:
1. Persist todos over sessions (data survives page refresh / browser close)
2. Do not allow duplicate todos with the same text
3. Checking a todo moves it visibly to another place (e.g., a "Completed" section)

## Test Scenarios

### 1. 1. Initial State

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

### 2. 2. Adding Todos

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

### 3. 3. Input Validation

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

### 4. 4. Duplicate Prevention

**Seed:** `e2e/seed.spec.ts`

#### 4.1. Prevent adding a todo with the same text as an existing todo

**File:** `tests/duplicate-prevention/exact-duplicate.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Buy groceries'
    - expect: 'Buy groceries' appears in the list
  3. Type 'Buy groceries' in the input and click 'Add'
    - expect: The duplicate is NOT added to the list
    - expect: The list still contains exactly one 'Buy groceries' item
    - expect: A visual indication or error message informs the user that a duplicate was rejected

#### 4.2. Prevent duplicate via Enter key

**File:** `tests/duplicate-prevention/duplicate-via-enter.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Walk the dog'
    - expect: 'Walk the dog' appears in the list
  3. Type 'Walk the dog' in the input and press Enter
    - expect: The duplicate is NOT added
    - expect: The list still contains exactly one 'Walk the dog' item

#### 4.3. Case sensitivity of duplicate detection

**File:** `tests/duplicate-prevention/case-sensitivity.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Buy Groceries'
    - expect: 'Buy Groceries' appears in the list
  3. Type 'buy groceries' (lowercase) in the input and click 'Add'
    - expect: Verify whether the system treats this as a duplicate (case-insensitive) or allows it (case-sensitive)
    - expect: Document observed behavior - either approach is acceptable as long as it is consistent

#### 4.4. Duplicate check after trimming whitespace

**File:** `tests/duplicate-prevention/whitespace-trimmed-duplicate.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Clean house'
    - expect: 'Clean house' appears in the list
  3. Type '  Clean house  ' (with leading/trailing spaces) in the input and click 'Add'
    - expect: The duplicate is NOT added (text should be trimmed before comparison)
    - expect: The list still contains exactly one 'Clean house' item

#### 4.5. Re-adding a previously deleted todo is allowed

**File:** `tests/duplicate-prevention/readd-deleted.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Temporary task'
    - expect: 'Temporary task' appears in the list
  3. Delete 'Temporary task' by clicking its x button
    - expect: The list is empty
  4. Type 'Temporary task' in the input and click 'Add'
    - expect: 'Temporary task' is successfully added again (no longer a duplicate since it was deleted)

### 5. 5. Completing Todos

**Seed:** `e2e/seed.spec.ts`

#### 5.1. Mark a todo as completed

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

#### 5.2. Unmark a completed todo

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

#### 5.3. Toggle multiple todos independently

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

### 6. 6. Completed Todos Move Visibly

**Seed:** `e2e/seed.spec.ts`

#### 6.1. Completed todo moves to a separate completed section

**File:** `tests/completed-movement/move-to-completed.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task A', 'Task B', and 'Task C'
    - expect: All three todos appear in the active list in order
  3. Click the checkbox next to 'Task B' to mark it as completed
    - expect: 'Task B' is removed from its original position in the active list
    - expect: 'Task B' appears in a visually distinct completed section (or at the bottom of the list, separated)
    - expect: 'Task A' and 'Task C' remain in the active list in their original order

#### 6.2. Uncompleting a todo moves it back to active section

**File:** `tests/completed-movement/move-back-to-active.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task A' and 'Task B'
    - expect: Both todos appear in the active list
  3. Mark 'Task A' as completed
    - expect: 'Task A' moves to the completed section
  4. Uncheck 'Task A'
    - expect: 'Task A' returns to the active section
    - expect: 'Task A' is no longer styled as completed

#### 6.3. Multiple completed todos are grouped together

**File:** `tests/completed-movement/multiple-completed-grouped.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task A', 'Task B', 'Task C', and 'Task D'
    - expect: All four todos appear in the active list
  3. Mark 'Task A' and 'Task C' as completed
    - expect: 'Task B' and 'Task D' remain in the active list
    - expect: 'Task A' and 'Task C' appear in the completed section
    - expect: The completed section is visually separated from the active list

#### 6.4. Deleting a completed todo from the completed section

**File:** `tests/completed-movement/delete-completed.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task A' and mark it as completed
    - expect: 'Task A' moves to the completed section
  3. Click the x button on the completed 'Task A'
    - expect: 'Task A' is fully removed
    - expect: If no other todos exist, the empty state message reappears

### 7. 7. Session Persistence

**Seed:** `e2e/seed.spec.ts`

#### 7.1. Todos persist after page refresh

**File:** `tests/persistence/refresh-persists.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Persistent Task A' and 'Persistent Task B'
    - expect: Both todos appear in the list
  3. Refresh the page (navigate to http://localhost:5173 again)
    - expect: 'Persistent Task A' and 'Persistent Task B' still appear in the list
    - expect: The order is preserved

#### 7.2. Completed state persists after page refresh

**File:** `tests/persistence/completed-state-persists.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task to complete' and mark it as completed
    - expect: The todo is checked and moved to the completed section
  3. Refresh the page
    - expect: 'Task to complete' still appears as completed (checked, strikethrough, in completed section)

#### 7.3. Deleted todos do not reappear after refresh

**File:** `tests/persistence/deleted-not-restored.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task to delete' and 'Task to keep'
    - expect: Both todos appear in the list
  3. Delete 'Task to delete'
    - expect: Only 'Task to keep' remains
  4. Refresh the page
    - expect: Only 'Task to keep' is in the list
    - expect: 'Task to delete' does not reappear

#### 7.4. Empty state persists correctly

**File:** `tests/persistence/empty-state-persists.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Temp' then delete it
    - expect: The list is empty and the empty state message is shown
  3. Refresh the page
    - expect: The list is still empty
    - expect: The empty state message is displayed

#### 7.5. Persistence uses localStorage (implementation verification)

**File:** `tests/persistence/uses-localstorage.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Storage test'
    - expect: The todo appears in the list
  3. Evaluate JavaScript: check localStorage for todo data
    - expect: localStorage contains an entry with the todo data (text and completed state)
  4. Clear localStorage and refresh
    - expect: The list is empty (confirms localStorage is the persistence mechanism)

### 8. 8. Deleting Todos

**Seed:** `e2e/seed.spec.ts`

#### 8.1. Delete a single todo

**File:** `tests/deleting-todos/delete-single.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add a todo 'Walk the dog'
    - expect: The todo appears in the list
  3. Click the 'x' button on the 'Walk the dog' todo item
    - expect: 'Walk the dog' is removed from the list
    - expect: The list is now empty
    - expect: The empty state message 'No todos yet. Add one above!' reappears

#### 8.2. Delete a specific todo from multiple

**File:** `tests/deleting-todos/delete-specific.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'First task', 'Second task', and 'Third task'
    - expect: All three todos appear in the list in order
  3. Click the 'x' button on 'Second task'
    - expect: 'Second task' is removed from the list
    - expect: 'First task' and 'Third task' remain in the list in their original order
    - expect: The list now shows exactly 2 items

#### 8.3. Delete all todos one by one restores empty state

**File:** `tests/deleting-todos/delete-all.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task A' and 'Task B'
    - expect: Both todos are visible in the list
  3. Click the 'x' button on 'Task A'
    - expect: 'Task A' is removed; 'Task B' remains in the list
  4. Click the 'x' button on 'Task B'
    - expect: 'Task B' is removed
    - expect: The list is empty
    - expect: The empty state message 'No todos yet. Add one above!' is displayed

### 9. 9. Edge Cases

**Seed:** `e2e/seed.spec.ts`

#### 9.1. Rapid sequential additions

**File:** `tests/edge-cases/rapid-additions.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Rapidly add 10 unique todos in succession using Enter key: 'Todo 1' through 'Todo 10'
    - expect: All 10 todos appear in the list in correct order
    - expect: Each todo has its own checkbox and delete button
    - expect: No duplicate or missing items

#### 9.2. Add todo, complete it, then try to add same text again

**File:** `tests/edge-cases/duplicate-completed-interaction.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Do laundry' and mark it as completed
    - expect: 'Do laundry' is in the completed section
  3. Type 'Do laundry' in the input and click 'Add'
    - expect: The duplicate is NOT added (the original still exists, even though completed)
    - expect: The list still has exactly one 'Do laundry'

#### 9.3. Input focus styling

**File:** `tests/edge-cases/input-focus-styling.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The input field has a default border color
  2. Click the text input field to give it focus
    - expect: The input field border changes to a green accent color (hsla(160, 100%, 37%, 1))
    - expect: The focus state is visually distinct from the default state

#### 9.4. Persistence survives adding and completing in same session

**File:** `tests/edge-cases/persistence-complex-session.spec.ts`

**Steps:**
  1. Navigate to http://localhost:5173
    - expect: The page loads with the empty state
  2. Add 'Task X', 'Task Y', 'Task Z'
    - expect: All three todos appear in the active list
  3. Mark 'Task Y' as completed
    - expect: 'Task Y' moves to the completed section
  4. Delete 'Task Z'
    - expect: 'Task X' is active, 'Task Y' is completed, 'Task Z' is gone
  5. Refresh the page
    - expect: 'Task X' is active
    - expect: 'Task Y' is still completed
    - expect: 'Task Z' does not reappear
