// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deleting Todos', () => {
  test('Delete all todos one by one until the list is empty', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const todo1 = page.getByRole('listitem').filter({ hasText: 'Todo 1' });
    const todo2 = page.getByRole('listitem').filter({ hasText: 'Todo 2' });

    // 1. Navigate to http://localhost:5173 and add two todos: 'Todo 1' and 'Todo 2'
    await page.goto('http://localhost:5173');
    await input.fill('Todo 1');
    await input.press('Enter');
    await input.fill('Todo 2');
    await input.press('Enter');
    await expect(todo1).toBeVisible();
    await expect(todo2).toBeVisible();

    // 2. Click the '×' button on 'Todo 1'
    await todo1.getByRole('button', { name: '×' }).click();
    await expect(todo1).not.toBeVisible();
    await expect(todo2).toBeVisible();
    await expect(page.getByText('No todos yet. Add one above!')).not.toBeVisible();

    // 3. Click the '×' button on 'Todo 2'
    await todo2.getByRole('button', { name: '×' }).click();
    await expect(todo2).not.toBeVisible();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
