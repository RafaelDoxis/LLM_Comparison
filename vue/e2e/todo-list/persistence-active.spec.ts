import { test, expect } from '@playwright/test';

test.describe('Session Persistence', () => {
  test('Active todos persist after page reload', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // Verify the page loads with no todo items
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // Add two todos: 'Persisted task 1' and 'Persisted task 2'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Persisted task 1');
    await page.getByRole('button', { name: 'Add' }).click();
    
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Persisted task 2');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify both todos appear in the active section
    await expect(page.getByText('Persisted task 1')).toBeVisible();
    await expect(page.getByText('Persisted task 2')).toBeVisible();
    await expect(page.locator('li')).toHaveCount(2);

    // Reload the page (F5 / hard reload)
    await page.goto('http://localhost:5173');
    
    // Verify 'Persisted task 1' and 'Persisted task 2' are both still visible in the active section after reload
    await expect(page.getByText('Persisted task 1')).toBeVisible();
    await expect(page.getByText('Persisted task 2')).toBeVisible();
    
    // Verify no data is lost after reload
    await expect(page.locator('li')).toHaveCount(2);
    
    // Verify empty state message is not shown (since we have todos)
    await expect(page.getByText('No todos yet. Add one above!')).not.toBeVisible();
  });
});