// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test('Active todos persist after page reload', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    const todoInput = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    // 2. Add two todos: 'Persisted task 1' and 'Persisted task 2'
    await todoInput.fill('Persisted task 1');
    await addButton.click();
    await todoInput.fill('Persisted task 2');
    await addButton.click();
    
    // expect: Both todos appear in the active section
    await expect(page.locator('listitem')).toHaveCount(2);

    // 3. Reload the page
    await page.reload();

    // expect: 'Persisted task 1' and 'Persisted task 2' are both still visible
    await expect(page.getByText('Todo List')).toBeVisible();
    await expect(page.locator('listitem')).toHaveCount(2);
    await expect(page.locator('listitem').filter({ hasText: 'Persisted task 1' })).toBeVisible();
    await expect(page.locator('listitem').filter({ hasText: 'Persisted task 2' })).toBeVisible();
  });
});
