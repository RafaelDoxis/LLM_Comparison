// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Input Validation', () => {
  test('Does not add a todo for whitespace-only input', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Type '   ' (three spaces) into the input field and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('   ');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByRole('list')).not.toBeVisible();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
