// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Completing Todos – Visual Separation', () => {
  // BUG: toggleTodo in TodoList.vue uses `todo.completed ? todo.completed : !todo.completed`
  // which never sets completed back to false. Unchecking a todo does not move it back to active.
  test.fixme('Unchecking a completed todo moves it back to the active section', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    const writeTests = page.getByRole('listitem').filter({ hasText: 'Write tests' });

    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Add 'Write tests' and mark it completed via its checkbox
    await input.fill('Write tests');
    await page.getByRole('button', { name: 'Add' }).click();
    await writeTests.getByRole('checkbox').click();
    await expect(page.getByText(/Completed \(\d+\)/)).toBeVisible();
    await expect(writeTests.getByRole('checkbox')).toBeChecked();

    // 3. Click the checkbox of 'Write tests' in the completed section to uncheck it
    await writeTests.getByRole('checkbox').click();
    await expect(page.getByText(/Completed \(\d+\)/)).not.toBeVisible();
    await expect(writeTests).toBeVisible();
    await expect(writeTests.getByRole('checkbox')).not.toBeChecked();
    await expect(page.getByText('No todos yet. Add one above!')).not.toBeVisible();
  });
});
