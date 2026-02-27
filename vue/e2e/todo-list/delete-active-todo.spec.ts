// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deleting Todos', () => {
  test('Delete a single active todo', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add the todo 'Clean the house'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Clean the house');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Clean the house')).toBeVisible();

    // 3. Click the '×' delete button next to 'Clean the house'
    await page.getByRole('button', { name: '×' }).click();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
