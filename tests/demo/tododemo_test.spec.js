import { test, expect } from '@playwright/test';

test('test to do demo @sanity', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('got to walk');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('gecorocies');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('enjoy the day');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('hello');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'got to walk' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'enjoy the day' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByTestId('footer-navigation').click();
  await page.getByRole('link', { name: 'All' }).click();
  await expect(page.getByText('gecorocies')).toBeVisible();
  await page.getByText('hello').click();
  await expect(page.getByTestId('footer-navigation')).toMatchAriaSnapshot(`
    - link "Completed":
      - /url: "#/completed"
    `);
});