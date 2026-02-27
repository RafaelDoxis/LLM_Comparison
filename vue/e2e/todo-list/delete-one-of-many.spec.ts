// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deleting Todos', () => {
  test('Delete one of several todos without affecting others', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add three todos: 'Keep me 1', 'Delete me', 'Keep me 2'
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    await input.fill('Keep me 1');
    await addButton.click();
    await input.fill('Delete me');
    await addButton.click();
    await input.fill('Keep me 2');
    await addButton.click();

    // 3. Click the '×' delete button on 'Delete me'
    await page.getByRole('listitem').filter({ hasText: 'Delete me×' }).getByRole('button').click();
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "Keep me 1"
        - listitem: "Keep me 2"
    `);
  });
});
