// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Does not add a todo with text identical to an existing active todo', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Type 'Buy groceries' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Buy groceries');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Buy groceries')).toBeVisible();

    // 3. Type 'Buy groceries' (exact same text) in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Buy groceries');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "Buy groceries"
    `);
  });
});
