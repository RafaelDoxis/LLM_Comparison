// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Input Validation', () => {
  test('Does not add a todo for whitespace-only input', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.evaluate('() => { localStorage.clear(); window.location.href = \'http://localhost:5173\'; }');
    
    // expect: The page loads with no todo items
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });

    // Type '   ' (three spaces) into the input field and click 'Add'  
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { \n  element.focus();\n  element.value = \'   \';\n  element.dispatchEvent(new Event(\'input\', { bubbles: true }));\n}');
    await page.getByRole('button', { name: 'Add' }).evaluate('(element) => { element.click(); }');
    
    // expect: No todo item is added to the list
    await page.evaluate('() => {\n  const lists = document.querySelectorAll(\'ul\');\n  return lists.length;\n}');
    
    // expect: The empty-state message 'No todos yet. Add one above!' remains visible
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });
  });
});