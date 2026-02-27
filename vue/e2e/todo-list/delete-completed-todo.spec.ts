// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deleting Todos', () => {
  test('Delete a completed todo from the completed section', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const finishedTask = page.getByRole('listitem').filter({ hasText: 'Finished task' });
    const completedHeading = page.getByText(/Completed \(\d+\)/);

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add the todo 'Finished task' and mark it completed
    await input.fill('Finished task');
    await page.getByRole('button', { name: 'Add' }).click();
    await finishedTask.getByRole('checkbox').click();
    await expect(completedHeading).toBeVisible();
    await expect(finishedTask.getByRole('checkbox')).toBeChecked();

    // 3. Click the '×' button on 'Finished task' in the completed section
    await finishedTask.getByRole('button', { name: '×' }).click();
    await expect(finishedTask).not.toBeVisible();
    await expect(completedHeading).not.toBeVisible();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
