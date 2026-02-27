// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add a todo by pressing the Enter key', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.evaluate('() => { localStorage.clear(); window.location.href = \'http://localhost:5173\'; }');
    
    // expect: The page loads with an empty input and no todo items
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });

    // Click the text input, type 'Walk the dog', then press the Enter key
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { \n  element.focus();\n  element.value = \'Walk the dog\';\n  element.dispatchEvent(new Event(\'input\', { bubbles: true }));\n}');
    
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => {\n  const event = new KeyboardEvent(\'keyup\', { key: \'Enter\', bubbles: true });\n  element.dispatchEvent(event);\n}');

    // expect: A new item 'Walk the dog' appears in the active todos section
    await page.getByText("Walk the dog").first().waitFor({ state: 'visible' });
    
    // expect: The input field is cleared after submission
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('');
    
    // Verify the todo has expected elements
    await expect(page.getByRole('button', { name: '×' })).toBeVisible();
  });
});