// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Empty State', () => {
  test('Empty state hides when a todo is added and reappears when all todos are deleted', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const emptyState = page.getByText('No todos yet. Add one above!');
    const temporaryTask = page.getByRole('listitem').filter({ hasText: 'Temporary task' });

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(emptyState).toBeVisible();

    // 2. Add the todo 'Temporary task'
    await input.fill('Temporary task');
    await input.press('Enter');
    await expect(emptyState).not.toBeVisible();
    await expect(temporaryTask).toBeVisible();

    // 3. Click the '×' delete button on 'Temporary task'
    await temporaryTask.getByRole('button', { name: '×' }).click();
    await expect(emptyState).toBeVisible();
  });
});
