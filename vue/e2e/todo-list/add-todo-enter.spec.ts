// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add a todo by pressing the Enter key', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // 2. Click the text input, type 'Walk the dog', then press the Enter key
    const todoInput = page.getByRole('textbox', { name: 'Add a new todo...' });
    await todoInput.fill('Walk the dog');
    await todoInput.press('Enter');
    
    await expect(todoInput).toHaveValue('');
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - list:
        - listitem: "Walk the dog"
      `);
  });
});
