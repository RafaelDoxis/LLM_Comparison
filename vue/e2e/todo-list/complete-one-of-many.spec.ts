// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Completing Todos – Visual Separation', () => {
  test('Completing one todo does not affect other active todos', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const taskA = page.getByRole('listitem').filter({ hasText: 'Task A' });
    const taskB = page.getByRole('listitem').filter({ hasText: 'Task B' });
    const taskC = page.getByRole('listitem').filter({ hasText: 'Task C' });

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add three todos: 'Task A', 'Task B', 'Task C'
    await input.fill('Task A');
    await page.getByRole('button', { name: 'Add' }).click();
    await input.fill('Task B');
    await input.press('Enter');
    await input.fill('Task C');
    await input.press('Enter');
    await expect(taskA.getByRole('checkbox')).not.toBeChecked();
    await expect(taskB.getByRole('checkbox')).not.toBeChecked();
    await expect(taskC.getByRole('checkbox')).not.toBeChecked();

    // 3. Click the checkbox for 'Task B'
    await taskB.getByRole('checkbox').click();
    await expect(page.getByText(/Completed \(\d+\)/)).toBeVisible();
    await expect(taskB.getByRole('checkbox')).toBeChecked();
    await expect(taskA).toBeVisible();
    await expect(taskA.getByRole('checkbox')).not.toBeChecked();
    await expect(taskC).toBeVisible();
    await expect(taskC.getByRole('checkbox')).not.toBeChecked();
  });
});
