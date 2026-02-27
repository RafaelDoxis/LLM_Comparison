// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test('Deleted todos do not reappear after page reload', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add 'Ephemeral task', then delete it with the '×' button
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Ephemeral task');
    await page.getByRole('button', { name: 'Add' }).click();
    await page.getByRole('button', { name: '×' }).click();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 3. Reload the page
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
