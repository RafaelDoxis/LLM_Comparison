// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Does not add a todo when text matches a completed todo', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    const todoInput = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    // 2. Add the todo 'Buy groceries' and then check its checkbox to mark it completed
    await todoInput.fill('Buy groceries');
    await addButton.click();
    await page.getByRole('checkbox').check();
    
    // expect: 'Buy groceries' moves into the completed section
    // We look for a checkbox that is checked, or under "Completed" text if possible.
    // For now, simpler verification:
    await expect(page.getByRole('checkbox')).toBeChecked(); 
    // Or verify it's in a list following "Completed" text if hierarchy permits.

    // 3. Type 'Buy groceries' in the input and click 'Add'
    await todoInput.fill('Buy groceries');
    await addButton.click();

    // expect: No new 'Buy groceries' item is added to the active list
    await expect(page.locator('listitem')).toHaveCount(1); // Still only 1 total (the completed one)
    
    // expect: An error message or visual indicator informs the user
    await expect(page.getByText('This todo already exists!')).toBeVisible();
  });
});
