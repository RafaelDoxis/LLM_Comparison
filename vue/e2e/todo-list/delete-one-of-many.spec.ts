// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deleting Todos', () => {
  test('Delete one of several todos without affecting others', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add three todos: 'Keep me 1', 'Delete me', 'Keep me 2'
    await input.fill('Keep me 1');
    await input.press('Enter');
    await input.fill('Delete me');
    await input.press('Enter');
    await input.fill('Keep me 2');
    await input.press('Enter');
    await expect(page.getByRole('listitem').filter({ hasText: 'Keep me 1' })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Delete me' })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Keep me 2' })).toBeVisible();

    // 3. Click the '×' delete button on 'Delete me'
    await page.getByRole('listitem').filter({ hasText: 'Delete me' }).getByRole('button', { name: '×' }).click();
    await expect(page.getByRole('listitem').filter({ hasText: 'Delete me' })).not.toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Keep me 1' })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Keep me 2' })).toBeVisible();
    await expect(page.getByText('No todos yet. Add one above!')).not.toBeVisible();
  });
});
