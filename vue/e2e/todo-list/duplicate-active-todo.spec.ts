// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Does not add a todo with text identical to an existing active todo', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    if(page.url() !== 'http://localhost:5173') {
      await page.goto('http://localhost:5173');
    } else {
      // 1. Navigate to http://localhost:5173
      await page.goto('http://localhost:5173');
      await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

      // 2. Type 'Buy groceries' in the input and click 'Add'
      await input.fill('Buy groceries');
      await addButton.click();
      await expect(page.getByRole('listitem').filter({ hasText: 'Buy groceries' })).toBeVisible();

      // 3. Type 'Buy groceries' (exact same text) in the input and click 'Add'
      await input.fill('Buy groceries');
      await addButton.click();
      await expect(page.getByRole('listitem').filter({ hasText: 'Buy groceries' })).toHaveCount(1);
      await expect(page.getByText('This todo already exists!')).toBeVisible();
    }
  });
});
