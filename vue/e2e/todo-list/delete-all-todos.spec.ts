// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deleting Todos', () => {
  test('Delete all todos one by one until the list is empty', async ({ page }) => {
    // 1. Navigate to http://localhost:5173 and add two todos: 'Todo 1' and 'Todo 2'
    await page.goto('http://localhost:5173');
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    await input.fill('Todo 1');
    await addButton.click();
    await input.fill('Todo 2');
    await addButton.click();

    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "Todo 1"
        - listitem: "Todo 2"
    `);

    // 2. Click the '×' button on 'Todo 1'
    await page.getByRole('listitem').filter({ hasText: 'Todo 1×' }).getByRole('button').click();
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "Todo 2"
    `);

    // 3. Click the '×' button on 'Todo 2'
    await page.getByRole('button', { name: '×' }).click();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
