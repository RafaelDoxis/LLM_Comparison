// spec: specs/todo-list.plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Input Validation', () => {
  test('Does not add a todo for whitespace-only input', async ({ page }) => {
    // 1. Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // 2. Type '   ' (three spaces) into the input field and click 'Add'
    const todoInput = page.getByRole('textbox', { name: 'Add a new todo...' });
    await todoInput.fill('   ');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // expect: No todo item is added to the list and empty-state message remains visible
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});
