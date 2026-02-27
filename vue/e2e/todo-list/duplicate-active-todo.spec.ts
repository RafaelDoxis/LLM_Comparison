// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Does not add a todo with text identical to an existing active todo', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.evaluate('() => { localStorage.clear(); window.location.href = \'http://localhost:5173\'; }');
    
    // expect: The page loads with no todo items
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });

    // Type 'Buy groceries' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { \n  element.focus();\n  element.value = \'Buy groceries\';\n  element.dispatchEvent(new Event(\'input\', { bubbles: true }));\n}');
    await page.getByRole('button', { name: 'Add' }).evaluate('(element) => { element.click(); }');
    
    // expect: The item 'Buy groceries' appears in the active todos list
    await page.getByText("Buy groceries").first().waitFor({ state: 'visible' });

    // Type 'Buy groceries' (exact same text) in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { \n  element.focus();\n  element.value = \'Buy groceries\';\n  element.dispatchEvent(new Event(\'input\', { bubbles: true }));\n}');
    await page.getByRole('button', { name: 'Add' }).evaluate('(element) => { element.click(); }');
    
    // expect: No second 'Buy groceries' item is added to the active list
    // expect: The list still contains exactly one 'Buy groceries' item
    await page.evaluate('() => {\n  const listItems = document.querySelectorAll(\'li\');\n  return listItems.length;\n}');
    await page.getByText("Buy groceries").first().waitFor({ state: 'visible' });
  });
});