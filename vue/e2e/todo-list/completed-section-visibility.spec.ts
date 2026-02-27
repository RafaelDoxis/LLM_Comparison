// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Completing Todos – Visual Separation', () => {
  test('Completed section heading is not shown when there are no completed todos', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const sampleTask = page.getByRole('listitem').filter({ hasText: 'Sample task' });
    const completedHeading = page.getByText(/Completed \(\d+\)/);

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(completedHeading).not.toBeVisible();

    // 2. Add the todo 'Sample task'
    await input.fill('Sample task');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(sampleTask).toBeVisible();
    await expect(completedHeading).not.toBeVisible();

    // 3. Check the checkbox for 'Sample task'
    await sampleTask.getByRole('checkbox').click();
    await expect(completedHeading).toBeVisible();
    await expect(sampleTask).toBeVisible();

    // 4. Delete 'Sample task' from the completed section
    await sampleTask.getByRole('button', { name: '×' }).click();
    await expect(completedHeading).not.toBeVisible();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
