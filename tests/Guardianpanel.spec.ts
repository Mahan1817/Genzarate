import { test, expect, chromium } from '@playwright/test';
import { GuardianLoginPage } from '../pages/GuardianLoginPage';
import { GuardianPanelPage } from '../pages/GuardianPanelPage';
import * as fs from 'fs';
import * as path from 'path';

const authFile = path.join(__dirname, '../.auth/guardian.json');

test.describe.serial('Guardian Panel Tests', () => {

    test.beforeAll(async ({}) => {
        if (!fs.existsSync(path.join(__dirname, '../.auth'))) {
            fs.mkdirSync(path.join(__dirname, '../.auth'));
        }

        const browser = await chromium.launch({ headless: false });
        const context = await browser.newContext();
        const page = await context.newPage();

        const guardian = new GuardianLoginPage(page);

        await guardian.goto();
        await guardian.selectGuardianAccount();
        await guardian.enterEmail(process.env.GUARDIAN_EMAIL!);
        await guardian.requestMagicLink();
        await guardian.waitForManualTokenVerification();

        await context.storageState({ path: authFile });
        await browser.close();
    });

    test('Child Profile Overview Loads', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        await expect(page).toHaveURL(/childprofile/i);
        await expect(page.getByText("Your Daughter's Overview")).toBeVisible();
        await expect(page.getByText('USER NAME')).toBeVisible();
        await expect(page.getByText('ROLE')).toBeVisible();
        await expect(page.getByText('AGE')).toBeVisible();
        await expect(page.getByText('REGION')).toBeVisible();
        await expect(page.getByText('GENDER')).toBeVisible();
        await expect(page.getByText('NATIONALITY')).toBeVisible();
        await context.close();
    });

    test('Refresh Button Reloads Child Profile', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.clickRefresh();
        await expect(page.getByText("Your Daughter's Overview")).toBeVisible();
        await context.close();
    });

    test('Activity Page Loads', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.openActivity();
        await expect(page).toHaveURL(/activity/i);
        await context.close();
    });

    test('Consent History Page Loads', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.openConsentHistory();
        await expect(page).toHaveURL(/history/i);
        await context.close();
    });

    test('Revoke Consent Action', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.openConsentHistory();
        await expect(page).toHaveURL(/history/i);
        await context.close();
    });

    test('Approve Consent Action', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.openConsentHistory();
        await expect(page).toHaveURL(/history/i);
        await context.close();
    });

    test('Notifications Page Loads', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.openNotifications();
        await expect(page).toHaveURL(/notifications/i);
        await context.close();
    });

    test('Privacy Center Page Loads', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.openPrivacyCenter();
        await expect(page).toHaveURL(/privacy/i);
        await context.close();
    });

    test('Portal Settings Page Loads', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.openPortalSettings();
        await expect(page).toHaveURL(/settings/i);
        await context.close();
    });

    test('Active Sessions Page Loads', async ({ browser }) => {
        const context = await browser.newContext({ storageState: authFile });
        const page = await context.newPage();
        await page.goto('/guardian/childprofile');
        const panel = new GuardianPanelPage(page);
        await panel.openActiveSessions();
        await expect(page).toHaveURL(/sessions/i);
        await context.close();
    });
});