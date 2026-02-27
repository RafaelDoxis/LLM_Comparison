// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Completing Todos – Visual Separation', () => {
  test('Completing one todo does not affect other active todos', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');

    // 2. Add three todos: 'Task A', 'Task B', 'Task C'
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const addButton = page.getByRole('button', { name: 'Add' });

    await input.fill('Task A');
    await addButton.click();
    await input.fill('Task B');
    await addButton.click();
    await input.fill('Task C');
    await addButton.click();

    // 3. Click the checkbox for 'Task B'
    await page.getByRole('listitem').filter({ hasText: 'Task B×' }).getByRole('checkbox').click();
    await expect(page.getByText('Completed (1)')).toBeVisible();
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "Task A"
        - listitem: "Task C"
    `);
  });
});
