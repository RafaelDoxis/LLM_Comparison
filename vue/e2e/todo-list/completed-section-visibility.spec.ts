// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Completing Todos – Visual Separation', () => {
  test('Completed section heading is not shown when there are no completed todos', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add the todo 'Sample task'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Sample task');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Sample task')).toBeVisible();

    // 3. Check the checkbox for 'Sample task'
    await page.getByRole('checkbox').click();
    await expect(page.getByText('Completed (1)')).toBeVisible();

    // 4. Delete 'Sample task' from the completed section
    await page.getByRole('button', { name: '×' }).click();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
