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
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Walk the dog');
    await page.getByRole('textbox', { name: 'Add a new todo...' }).press('Enter');
    await expect(page.getByRole('listitem').filter({ hasText: 'Walk the dog' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('');
  });
});
