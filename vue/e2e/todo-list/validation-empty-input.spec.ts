// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Input Validation', () => {
  test('Does not add a todo when the input is empty', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const emptyState = page.getByText('No todos yet. Add one above!');

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByRole('list')).not.toBeVisible();
    await expect(emptyState).toBeVisible();

    // 2. Click the 'Add' button without typing anything
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByRole('list')).not.toBeVisible();
    await expect(emptyState).toBeVisible();

    // 3. Focus the input field and press the Enter key without typing
    await input.fill('');
    await input.press('Enter');
    await expect(page.getByRole('list')).not.toBeVisible();
    await expect(emptyState).toBeVisible();
  });
});
