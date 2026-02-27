// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Allows adding a todo after the duplicate has been deleted', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add the todo 'Clean dishes', then delete it using the '×' button
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Clean dishes');
    await page.getByRole('button', { name: 'Add' }).click();
    await page.getByRole('button', { name: '×' }).click();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 3. Type 'Clean dishes' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Clean dishes');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Clean dishes')).toBeVisible();
  });
});
