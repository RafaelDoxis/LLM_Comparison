// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Does not add a todo with text identical to an existing active todo', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    const todoInput = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    // 2. Type 'Buy groceries' in the input and click 'Add'
    await todoInput.fill('Buy groceries');
    await addButton.click();
    await expect(page.locator('listitem')).toHaveCount(1);
    await expect(page.locator('listitem')).toContainText('Buy groceries');

    // 3. Type 'Buy groceries' (exact same text) in the input and click 'Add'
    await todoInput.fill('Buy groceries');
    await addButton.click();
    
    // expect: No second 'Buy groceries' item is added to the active list
    await expect(page.locator('listitem')).toHaveCount(1);
    // Optional: check for error message observed in snapshot
    await expect(page.getByText('This todo already exists!')).toBeVisible();
  });
});
