// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('Active todos persist after page reload', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });

    // 1. Navigate to http://localhost:5173
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add two todos: 'Persisted task 1' and 'Persisted task 2'
    await input.fill('Persisted task 1');
    await input.press('Enter');
    await input.fill('Persisted task 2');
    await input.press('Enter');
    await expect(page.getByRole('listitem').filter({ hasText: 'Persisted task 1' })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Persisted task 2' })).toBeVisible();

    // 3. Reload the page
    await page.reload();
    await expect(page.getByRole('listitem').filter({ hasText: 'Persisted task 1' })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Persisted task 2' })).toBeVisible();
  });
});
