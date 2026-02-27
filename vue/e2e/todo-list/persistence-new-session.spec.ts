// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('Todos persist across a full browser session close-and-reopen (localStorage)', async ({ page, context }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });

    // 1. Navigate to http://localhost:5173 and add the todo 'Survive close'
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
    await input.fill('Survive close');
    await input.press('Enter');
    await expect(page.getByRole('listitem').filter({ hasText: 'Survive close' })).toBeVisible();

    // 2. Close the browser tab and open a new one, then navigate back to http://localhost:5173
    await page.close();
    const newPage = await context.newPage();
    await newPage.goto('http://localhost:5173');
    await expect(newPage.getByRole('listitem').filter({ hasText: 'Survive close' })).toBeVisible();
  });
});
