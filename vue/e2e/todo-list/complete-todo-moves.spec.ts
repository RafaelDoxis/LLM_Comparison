// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Completing Todos – Visual Separation', () => {
  test('Checking a todo moves it to the Completed section', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add the todo 'Read a book'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Read a book');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Read a book')).toBeVisible();

    // 3. Click the checkbox next to 'Read a book'
    await page.getByRole('checkbox').click();
    await expect(page.getByText('Completed (1)')).toBeVisible();
    await expect(page.getByRole('checkbox')).toBeChecked();
  });
});
