// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Empty State', () => {
  test('Empty state appears in the active section after all todos are moved to completed', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const onlyTask = page.getByRole('listitem').filter({ hasText: 'Only task' });
    const emptyState = page.getByText('No todos yet. Add one above!');

    // 1. Navigate to http://localhost:5173 and add 'Only task'
    await page.goto('http://localhost:5173');
    await input.fill('Only task');
    await input.press('Enter');
    await expect(onlyTask).toBeVisible();
    await expect(emptyState).not.toBeVisible();

    // 2. Mark 'Only task' as completed via its checkbox
    await onlyTask.getByRole('checkbox').click();
    await expect(page.getByText(/Completed \(\d+\)/)).toBeVisible();
    await expect(onlyTask.getByRole('checkbox')).toBeChecked();
    await expect(emptyState).toBeVisible();
  });
});
