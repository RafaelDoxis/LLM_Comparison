// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Does not add a todo when text matches a completed todo', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add the todo 'Buy groceries' and then check its checkbox to mark it completed
    await input.fill('Buy groceries');
    await addButton.click();
    await page.getByRole('listitem').filter({ hasText: 'Buy groceries' }).getByRole('checkbox').click();
    await expect(page.getByText('Completed (1)')).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Buy groceries' }).getByRole('checkbox')).toBeChecked();

    // 3. Type 'Buy groceries' in the input and click 'Add'
    await input.fill('Buy groceries');
    await addButton.click();
    await expect(page.getByRole('listitem').filter({ hasText: 'Buy groceries' })).toHaveCount(1);
    await expect(page.getByText('This todo already exists!')).toBeVisible();
  });
});
