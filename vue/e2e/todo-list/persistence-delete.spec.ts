// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('Deleted todos do not reappear after page reload', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const ephemeralTask = page.getByRole('listitem').filter({ hasText: 'Ephemeral task' });
    const emptyState = page.getByText('No todos yet. Add one above!');

    // 1. Navigate to http://localhost:5173
    await expect(emptyState).toBeVisible();

    // 2. Add 'Ephemeral task', then delete it with the '×' button
    await input.fill('Ephemeral task');
    await input.press('Enter');
    await ephemeralTask.getByRole('button', { name: '×' }).click();
    await expect(ephemeralTask).not.toBeVisible();
    await expect(emptyState).toBeVisible();

    // 3. Reload the page
    await page.reload();
    await expect(ephemeralTask).not.toBeVisible();
    await expect(emptyState).toBeVisible();
  });
});
