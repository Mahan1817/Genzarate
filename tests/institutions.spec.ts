import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { InstitutionPage } from '../pages/InstitutionPage';
import { adminUser } from '../fixtures/testData';

test.describe('Institutions Module', () => {

    test.beforeEach(async ({ page }) => {
        const adminLogin = new AdminLoginPage(page);
        await adminLogin.goto();
        await adminLogin.login(adminUser.username, adminUser.password);
        await page.waitForURL(/\/admin\/dashboard/, { timeout: 10000 });

        const institutions = new InstitutionPage(page);
        await institutions.navigateToInstitutions();
        await expect(page).toHaveURL(/admin\/universities/i, { timeout: 10000 });
    });

    test('Create a new institute (literal values, matches manual run)', async ({ page }) => {
        const institutions = new InstitutionPage(page);

        await institutions.addInstitute('ABC SCHOOL', 'AB_PRIVATE');

        await expect(page.getByText('ABC SCHOOL', { exact: true })).toBeVisible({ timeout: 10000 });

        await institutions.deleteInstituteByName('ABC SCHOOL');
        await expect(page.getByText('ABC SCHOOL', { exact: true })).not.toBeVisible();
    });
});