// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Empty State', () => {
  test('Empty state is visible on initial page load with no stored todos', async ({ page }) => {
    // 1. Clear localStorage and navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
    await expect(page.getByRole('list')).not.toBeVisible();
  });
});
