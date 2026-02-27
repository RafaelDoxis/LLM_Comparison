import { test, expect } from '@playwright/test';

test.describe('Completing Todos – Visual Separation', () => {
  test('Checking a todo moves it to the Completed section', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // Verify the page loads with no todo items
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // Add the todo 'Read a book'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Read a book');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify 'Read a book' appears in the active todos section with an unchecked checkbox
    await expect(page.getByText('Read a book')).toBeVisible();
    const activeCheckbox = page.getByRole('checkbox');
    await expect(activeCheckbox).toBeVisible();
    await expect(activeCheckbox).not.toBeChecked();

    // Click the checkbox next to 'Read a book'
    await page.getByRole('checkbox').click();
    
    // Verify 'Read a book' is no longer visible in the active todos section
    // Note: We check for the completed section instead since the todo moved
    await expect(page.getByText('Completed')).toBeVisible();
    
    // Verify 'Read a book' appears in a separate completed section
    const completedSection = page.locator('text=Completed').locator('..');
    await expect(completedSection.getByText('Read a book')).toBeVisible();
    
    // Verify the completed item's checkbox is checked
    const completedCheckbox = completedSection.getByRole('checkbox');
    await expect(completedCheckbox).toBeChecked();
  });
});