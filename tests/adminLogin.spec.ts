import { test, expect } from '@playwright/test';

import { AdminLoginPage } from '../pages/AdminLoginPage';
import { adminUser } from '../fixtures/testData';

test.describe('Admin Login Module', () => {

    test('TC01 - Valid Admin Login', async ({ page }) => {
        const adminLogin = new AdminLoginPage(page);

        await adminLogin.goto();
        await adminLogin.login(adminUser.username, adminUser.password);

        await page.waitForURL(/\/admin\/dashboard/, { timeout: 10000 });

        await expect(page).toHaveURL(/\/admin\/dashboard/);
    });

    test('TC02 - Invalid Password', async ({ page }) => {
        const adminLogin = new AdminLoginPage(page);

        await adminLogin.goto();

        await adminLogin.login(
            adminUser.username,
            'WrongPassword123'
        );

        await expect(page).toHaveURL(
            /admin/i
        );
    });

    test('TC03 - Invalid Username', async ({ page }) => {
        const adminLogin = new AdminLoginPage(page);

        await adminLogin.goto();

        await adminLogin.login(
            'wrong_admin',
            adminUser.password
        );

        await expect(page).toHaveURL(
            /admin/i
        );
    });

    test('TC04 - Empty Username', async ({ page }) => {
        const adminLogin = new AdminLoginPage(page);
    
        await adminLogin.goto();
    
        await adminLogin.enterUsername('');
        await adminLogin.enterPassword(adminUser.password);
    
        await expect(
            page.getByRole('button', { name: 'Sign In' })
        ).toBeDisabled();
    });

    test('TC05 - Empty Password', async ({ page }) => {
        const adminLogin = new AdminLoginPage(page);
    
        await adminLogin.goto();
    
        await adminLogin.enterUsername(adminUser.username);
        await adminLogin.enterPassword('');
    
        await expect(
            page.getByRole('button', { name: 'Sign In' })
        ).toBeDisabled();
    });
    
    test('TC06 - Both Fields Empty', async ({ page }) => {
        const adminLogin = new AdminLoginPage(page);
    
        await adminLogin.goto();
    
        await adminLogin.enterUsername('');
        await adminLogin.enterPassword('');
    
        await expect(
            page.getByRole('button', { name: 'Sign In' })
        ).toBeDisabled();
    });

});