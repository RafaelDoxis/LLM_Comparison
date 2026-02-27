import { test, expect } from '@playwright/test';

test.describe('Adding Todos', () => {
  test('Add a todo by clicking the Add button', async ({ page }) => {
    // Navigate to http://localhost:5173
    await page.goto('http://localhost:5173');
    
    // Verify the page loads and shows the 'Todo List' heading
    await expect(page.getByRole('heading', { name: 'Todo List' })).toBeVisible();
    
    // Verify the text input is empty and the 'Add' button is visible
    const input = page.getByRole('textbox', { name: 'Add a new todo...' });
    await expect(input).toBeVisible();
    await expect(input).toHaveValue('');
    await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
    
    // Verify the empty-state message is visible
    await expect(page.getByText('No todos yet. Add one above!')).toBeVisible();

    // Click the 'Add a new todo...' text input and type 'Buy groceries'
    await page.getByRole('textbox', { name: 'Add a new todo...' }).fill('Buy groceries');
    
    // Verify the input field shows the text 'Buy groceries'
    await expect(input).toHaveValue('Buy groceries');

    // Click the 'Add' button
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify a new item 'Buy groceries' appears in the active todos section
    const todoItem = page.getByText('Buy groceries');
    await expect(todoItem).toBeVisible();
    
    // Verify the input field is cleared and empty
    await expect(input).toHaveValue('');
    
    // Verify the empty-state message is no longer visible
    await expect(page.getByText('No todos yet. Add one above!')).not.toBeVisible();
    
    // Verify the item has an unchecked checkbox and a delete button '×'
    const todoListItem = page.locator('li').filter({ hasText: 'Buy groceries' });
    await expect(todoListItem.getByRole('checkbox')).toBeVisible();
    await expect(todoListItem.getByRole('checkbox')).not.toBeChecked();
    await expect(todoListItem.getByRole('button', { name: '×' })).toBeVisible();
  });
});