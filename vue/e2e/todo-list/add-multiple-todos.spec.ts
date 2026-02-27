// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add multiple todos in sequence', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.evaluate('() => { localStorage.clear(); window.location.href = \'http://localhost:5173\'; }');
    
    // expect: The page loads with no todo items
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });

    // Type 'First task' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { \n  element.focus();\n  element.value = \'First task\';\n  element.dispatchEvent(new Event(\'input\', { bubbles: true }));\n}');
    await page.getByRole('button', { name: 'Add' }).evaluate('(element) => { element.click(); }');
    
    // expect: A list item 'First task' appears in the active section
    await page.getByText("First task").first().waitFor({ state: 'visible' });

    // Type 'Second task' in the input and press Enter
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { \n  element.focus();\n  element.value = \'Second task\';\n  element.dispatchEvent(new Event(\'input\', { bubbles: true }));\n}');
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => {\n  const event = new KeyboardEvent(\'keyup\', { key: \'Enter\', bubbles: true });\n  element.dispatchEvent(event);\n}');
    
    // expect: A list item 'Second task' appears below 'First task'
    await page.getByText("Second task").first().waitFor({ state: 'visible' });

    // Type 'Third task' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { \n  element.focus();\n  element.value = \'Third task\';\n  element.dispatchEvent(new Event(\'input\', { bubbles: true }));\n}');
    await page.getByRole('button', { name: 'Add' }).evaluate('(element) => { element.click(); }');
    
    // expect: A list item 'Third task' appears below 'Second task'
    await page.getByText("Third task").first().waitFor({ state: 'visible' });
    
    // expect: The active list contains exactly three items in insertion order: 'First task', 'Second task', 'Third task'
    await expect(page.locator('body')).toMatchAriaSnapshot(`
- list:
  - listitem: "First task"
  - listitem: "Second task"
  - listitem: "Third task"
`);
  });
});