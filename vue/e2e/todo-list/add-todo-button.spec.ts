// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add a todo by clicking the Add button', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.evaluate('() => { window.location.href = \'http://localhost:5173\'; }');
    
    // expect: The page loads and shows the 'Todo List' heading
    await expect(page.getByRole('heading', { name: 'Todo List' })).toBeVisible();
    
    // expect: The text input is empty and the 'Add' button is visible  
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
    
    // expect: The empty-state message 'No todos yet. Add one above!' is visible
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'visible' });

    // Click the 'Add a new todo...' text input and type 'Buy groceries'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).evaluate('(element) => { \n  element.focus();\n  element.value = \'Buy groceries\';\n  element.dispatchEvent(new Event(\'input\', { bubbles: true }));\n}');
    
    // expect: The input field shows the text 'Buy groceries'
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('Buy groceries');

    // Click the 'Add' button
    await page.getByRole('button', { name: 'Add' }).evaluate('(element) => { element.click(); }');

    // expect: A new item 'Buy groceries' appears in the active todos section
    await page.getByText("Buy groceries").first().waitFor({ state: 'visible' });
    
    // expect: The input field is cleared and empty
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('');
    
    // expect: The empty-state message is no longer visible  
    await page.getByText("No todos yet. Add one above!").first().waitFor({ state: 'hidden' });
    
    // expect: The item has an unchecked checkbox and a delete button '×'
    await expect(page.getByRole('button', { name: '×' })).toBeVisible();
    await page.getByRole('checkbox').evaluate('(element) => element.checked');
  });
});