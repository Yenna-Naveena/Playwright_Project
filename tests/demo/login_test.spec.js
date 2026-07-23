import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login_page.spec.js';

test('sauce demo test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
})