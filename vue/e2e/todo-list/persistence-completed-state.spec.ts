// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test('Completed state persists after page reload', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add 'Task A' and 'Task B', then mark 'Task B' as completed
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    await input.fill('Task A');
    await addButton.click();
    await input.fill('Task B');
    await addButton.click();

    await page.getByRole('listitem').filter({ hasText: 'Task B×' }).getByRole('checkbox').click();
    await expect(page.getByText('Task A')).toBeVisible();
    await expect(page.getByText('Completed (1)')).toBeVisible();

    // 3. Reload the page
    await page.goto('http://localhost:5173');
    await expect(page.getByText('Task A')).toBeVisible();
    await expect(page.getByText('Completed (1)')).toBeVisible();
    await expect(page.getByText('Task B')).toBeVisible();
  });
});
