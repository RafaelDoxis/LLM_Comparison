import { test, expect } from '@playwright/test';

test.describe('Input Validation', () => {
  test('Does not add a todo when the input is empty', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // Verify the page loads with no todo items
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
    
    // Click the 'Add' button without typing anything
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify no todo item is added to the list
    await expect(page.locator('li')).toHaveCount(0);
    
    // Verify the empty-state message remains visible
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // Focus the input field and press the Enter key without typing
    await page.getByRole('textbox', { name: 'Add a new todo...' }).focus();
    await page.keyboard.press('Enter');
    
    // Verify no todo item is added to the list
    await expect(page.locator('li')).toHaveCount(0);
    
    // Verify the empty-state message remains visible
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});