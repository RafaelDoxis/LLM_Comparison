// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Input Validation', () => {
  test('Does not add a todo when the input is empty', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Click the 'Add' button without typing anything
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 3. Focus the input field and press the Enter key without typing
    const todoInput = page.getByRole('textbox', { name: 'Add a new todo...' });
    await todoInput.focus();
    await todoInput.press('Enter');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
