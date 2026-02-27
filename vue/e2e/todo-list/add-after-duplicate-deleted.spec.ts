// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Allows adding a todo after the duplicate has been deleted', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });
    const emptyState = page.getByText('No todos yet. Add one above!');

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(emptyState).toBeVisible();

    // 2. Add the todo 'Clean dishes', then delete it using the '×' button
    await input.fill('Clean dishes');
    await addButton.click();
    await page.getByRole('listitem').filter({ hasText: 'Clean dishes' }).getByRole('button', { name: '×' }).click();
    await expect(page.getByRole('listitem').filter({ hasText: 'Clean dishes' })).not.toBeVisible();
    await expect(emptyState).toBeVisible();

    // 3. Type 'Clean dishes' in the input and click 'Add'
    await input.fill('Clean dishes');
    await addButton.click();
    await expect(page.getByRole('listitem').filter({ hasText: 'Clean dishes' })).toBeVisible();
    await expect(emptyState).not.toBeVisible();
  });
});
