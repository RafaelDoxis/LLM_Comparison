// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deleting Todos', () => {
  test('Delete a completed todo from the completed section', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add the todo 'Finished task' and mark it completed
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Finished task');
    await page.getByRole('button', { name: 'Add' }).click();
    await page.getByRole('checkbox').click();
    await expect(page.getByText('Completed (1)')).toBeVisible();

    // 3. Click the '×' button on 'Finished task' in the completed section
    await page.getByRole('button', { name: '×' }).click();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
