// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('Completed state persists after page reload', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const taskA = page.getByRole('listitem').filter({ hasText: 'Task A' });
    const taskB = page.getByRole('listitem').filter({ hasText: 'Task B' });

    // 1. Navigate to http://localhost:5173
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add 'Task A' and 'Task B', then mark 'Task B' as completed
    await input.fill('Task A');
    await input.press('Enter');
    await input.fill('Task B');
    await input.press('Enter');
    await taskB.getByRole('checkbox').click();
    await expect(taskA.getByRole('checkbox')).not.toBeChecked();
    await expect(taskB.getByRole('checkbox')).toBeChecked();
    await expect(page.getByText(/Completed \(\d+\)/)).toBeVisible();

    // 3. Reload the page
    await page.reload();
    await expect(taskA.getByRole('checkbox')).not.toBeChecked();
    await expect(taskB.getByRole('checkbox')).toBeChecked();
    await expect(page.getByText(/Completed \(\d+\)/)).toBeVisible();
  });
});
