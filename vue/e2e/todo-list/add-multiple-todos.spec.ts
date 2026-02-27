// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add multiple todos in sequence', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Type 'First task' in the input and click 'Add'
    await input.fill('First task');
    await addButton.click();
    await expect(page.getByRole('listitem').filter({ hasText: 'First task' })).toBeVisible();

    // 3. Type 'Second task' in the input and press Enter
    await input.fill('Second task');
    await input.press('Enter');
    await expect(page.getByRole('listitem').filter({ hasText: 'Second task' })).toBeVisible();

    // 4. Type 'Third task' in the input and click 'Add'
    await input.fill('Third task');
    await addButton.click();
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "First task"
        - listitem: "Second task"
        - listitem: "Third task"
    `);
  });
});
