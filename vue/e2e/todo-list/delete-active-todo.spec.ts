// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deleting Todos', () => {
  test('Delete a single active todo', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const cleanTheHouse = page.getByRole('listitem').filter({ hasText: 'Clean the house' });

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add the todo 'Clean the house'
    await input.fill('Clean the house');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(cleanTheHouse).toBeVisible();

    // 3. Click the '×' delete button next to 'Clean the house'
    await cleanTheHouse.getByRole('button', { name: '×' }).click();
    await expect(cleanTheHouse).not.toBeVisible();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
