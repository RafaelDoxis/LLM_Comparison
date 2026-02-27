// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add a todo by clicking the Add button', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('Todo List')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Click the 'Add a new todo...' text input and type 'Buy groceries'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).click();
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Buy groceries');
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('Buy groceries');

    // 3. Click the 'Add' button
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Buy groceries')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Add a new todo...' })).toHaveValue('');
    await expect(page.getByRole('button', { name: '×' })).toBeVisible();
    await expect(page.getByRole('checkbox')).toBeVisible();
  });
});
