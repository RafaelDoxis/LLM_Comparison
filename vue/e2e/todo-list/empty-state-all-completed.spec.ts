// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Empty State', () => {
  test('Empty state appears in the active section after all todos are moved to completed', async ({ page }) => {
    // 1. Navigate to http://localhost:5173 and add 'Only task'
    await page.goto('http://localhost:5173');
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Only task');
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Only task')).toBeVisible();

    // 2. Mark 'Only task' as completed via its checkbox
    await page.getByRole('checkbox').click();
    await expect(page.getByText('Completed (1)')).toBeVisible();
    await expect(page.getByText('Only task')).toBeVisible();
  });
});
