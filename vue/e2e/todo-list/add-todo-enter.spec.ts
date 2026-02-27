// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add a todo by pressing the Enter key', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Click the text input, type 'Walk the dog', then press the Enter key
    await page.getByRole('textbox', { name: 'Add a new todo...' }).click();
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Walk the dog');
    await page.keyboard.press('Enter');
    await expect(page.getByText('Walk the dog')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('');
  });
});
