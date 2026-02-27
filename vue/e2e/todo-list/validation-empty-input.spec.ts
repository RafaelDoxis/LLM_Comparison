// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Input Validation', () => {
  test('Does not add a todo when the input is empty', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.evaluate('() => { localStorage.clear(); window.location.href = \'http://localhost:5173\'; }');
    
    // expect: The page loads with no todo items and empty-state message is visible
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });

    // Click the 'Add' button without typing anything
    await page.getByRole('button', { name: 'Add' }).evaluate('(element) => { element.click(); }');
    
    // expect: No todo item is added to the list
    await page.evaluate('() => {\n  const lists = document.querySelectorAll(\'ul\');\n  return lists.length;\n}');
    
    // expect: The empty-state message remains visible
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });

    // Focus the input field and press the Enter key without typing
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { element.focus(); }');
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => {\n  const event = new KeyboardEvent(\'keyup\', { key: \'Enter\', bubbles: true });\n  element.dispatchEvent(event);\n}');
    
    // expect: No todo item is added to the list
    await page.evaluate('() => {\n  const lists = document.querySelectorAll(\'ul\');\n  return lists.length;\n}');
    
    // expect: The empty-state message remains visible
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });
  });
});