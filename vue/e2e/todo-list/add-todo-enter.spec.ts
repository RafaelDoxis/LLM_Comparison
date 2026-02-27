import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add a todo by pressing the Enter key', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // Verify the page loads with an empty input and no todo items
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    await expect(input).toBeVisible();
    await expect(input).toHaveValue('');
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // Click the text input, type 'Walk the dog', then press the Enter key
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Walk the dog');
    
    // Press Enter to submit the todo
    await page.keyboard.press('Enter');
    
    // Verify a new item 'Walk the dog' appears in the active todos section
    await expect(page.getByText('Walk the dog')).toBeVisible();
    
    // Verify the input field is cleared after submission
    await expect(input).toHaveValue('');
  });
});