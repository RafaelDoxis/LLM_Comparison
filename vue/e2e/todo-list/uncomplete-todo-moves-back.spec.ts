// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Completing Todos – Visual Separation', () => {
  test('Unchecking a completed todo moves it back to the active section', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add 'Write tests' and mark it completed via its checkbox
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Write tests');
    await page.getByRole('button', { name: 'Add' }).click();
    await page.getByRole('checkbox').click();
    await expect(page.getByText('Completed (1)')).toBeVisible();

    // 3. Click the checkbox of 'Write tests' in the completed section to uncheck it
    await page.getByRole('checkbox').click();
    await expect(page.getByText('Write tests')).toBeVisible();
    await expect(page.getByRole('checkbox')).not.toBeChecked();
  });
});
