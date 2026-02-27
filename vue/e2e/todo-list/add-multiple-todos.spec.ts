import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add multiple todos in sequence', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // Verify the page loads with no todo items
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // Type 'First task' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('First task');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify a list item 'First task' appears in the active section
    await expect(page.getByText('First task')).toBeVisible();

    // Type 'Second task' in the input and press Enter
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Second task');
    await page.keyboard.press('Enter');
    
    // Verify a list item 'Second task' appears below 'First task'  
    await expect(page.getByText('Second task')).toBeVisible();

    // Type 'Third task' in the input and click 'Add'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Third task');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify a list item 'Third task' appears below 'Second task'
    await expect(page.getByText('Third task')).toBeVisible();
    
    // Verify the active list contains exactly three items in insertion order
    const todoItems = page.locator('li');
    await expect(todoItems).toHaveCount(3);
    
    // Verify the order: 'First task', 'Second task', 'Third task'
    await expect(todoItems.nth(0)).toContainText('First task');
    await expect(todoItems.nth(1)).toContainText('Second task');
    await expect(todoItems.nth(2)).toContainText('Third task');
  });
});