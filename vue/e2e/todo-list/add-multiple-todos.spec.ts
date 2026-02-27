// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add multiple todos in sequence', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    const todoInput = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    // 2. Type 'First task' in the input and click 'Add'
    await todoInput.fill('First task');
    await addButton.click();
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "First task"
      `);

    // 3. Type 'Second task' in the input and press Enter
    await todoInput.fill('Second task');
    await todoInput.press('Enter');
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "First task"
        - listitem: "Second task"
      `);

    // 4. Type 'Third task' in the input and click 'Add'
    await todoInput.fill('Third task');
    await addButton.click();
    
    // Verify the active list contains exactly three items in insertion order
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "First task"
        - listitem: "Second task"
        - listitem: "Third task"
      `);
  });
});
