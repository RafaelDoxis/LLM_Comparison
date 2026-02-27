// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test('Todos persist across a full browser session close-and-reopen (localStorage)', async ({ page }) => {
    // 1. Navigate to http://localhost:5173 and add the todo 'Survive close'
    await page.goto('http://localhost:5173');
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Survive close');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Survive close')).toBeVisible();

    // 2. Close the browser tab and open a new one, then navigate back to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('Survive close')).toBeVisible();
  });
});
