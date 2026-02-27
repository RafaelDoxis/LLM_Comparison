import { test, expect } from '@playwright/test';

test.describe('Input Validation', () => {
  test('Does not add a todo for whitespace-only input', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // Verify the page loads with no todo items
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // Type '   ' (three spaces) into the input field and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('   ');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify no todo item is added to the list
    await expect(page.locator('li')).toHaveCount(0);
    
    // Verify the empty-state message 'No todos yet. Add one above!' remains visible
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();
  });
});