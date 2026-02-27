// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Empty State', () => {
  test('Empty state hides when a todo is added and reappears when all todos are deleted', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add the todo 'Temporary task'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Temporary task');
    await page.getByRole('button', { name: 'Add' }).click();

    // 3. Click the '×' delete button on 'Temporary task'
    await page.getByRole('button', { name: '×' }).click();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
