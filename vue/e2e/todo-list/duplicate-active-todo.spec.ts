import { test, expect } from '@playwright/test';

test.describe('Duplicate Prevention', () => {
  test('Does not add a todo with text identical to an existing active todo', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // Verify the page loads with no todo items
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // Type 'Buy groceries' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Buy groceries');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify the item 'Buy groceries' appears in the active todos list
    await expect(page.getByText('Buy groceries')).toBeVisible();
    await expect(page.locator('li')).toHaveCount(1);

    // Type 'Buy groceries' (exact same text) in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Buy groceries');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify no second 'Buy groceries' item is added to the active list
    await expect(page.locator('li')).toHaveCount(1);
    
    // Verify the list still contains exactly one 'Buy groceries' item
    await expect(page.getByText('Buy groceries')).toBeVisible();
    
    // Verify an error message or visual indication is shown to the user explaining the duplicate is not allowed
    await expect(page.getByText('This todo already exists!')).toBeVisible();
  });
});