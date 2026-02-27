// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Does not add a todo when text matches a completed todo', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add the todo 'Buy groceries' and then check its checkbox to mark it completed
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Buy groceries');
    await page.getByRole('button', { name: 'Add' }).click();
    await page.getByRole('checkbox').click();
    await expect(page.getByText('Completed (1)')).toBeVisible();

    // 3. Type 'Buy groceries' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Buy groceries');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('Buy groceries');
  });
});
