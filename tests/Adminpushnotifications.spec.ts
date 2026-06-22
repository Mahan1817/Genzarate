import { test, expect } from '@playwright/test';
import { AdminPushNotificationsPage } from '../pages/AdminPushNotificationsPage';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME!;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!;

test.describe('Admin - Push Notifications', () => {

    test.beforeEach(async ({ page }) => {
        const admin = new AdminPushNotificationsPage(page);
        await admin.goto();
        await admin.login(ADMIN_USERNAME, ADMIN_PASSWORD);
        await admin.openPushNotifications();
    });

    test('Push Notifications Page Loads', async ({ page }) => {
        await expect(page).toHaveURL(/notifications/i);
        await expect(
            page.getByRole('textbox', { name: 'ENTER PUSH TITLE' })
        ).toBeVisible();
        await expect(
            page.getByRole('textbox', { name: 'WRITE PUSH MESSAGE...' })
        ).toBeVisible();
    });

    test('Send Push to All Users and Guardians', async ({ page }) => {
        const admin = new AdminPushNotificationsPage(page);

        await admin.enterTitle('Hi There');
        await admin.enterMessage('Hey Everyone');
        await admin.sendPush();

        await expect(page).toHaveURL(/notifications/i);
        await expect(
            page.getByRole('button', { name: 'Send Push' })
        ).toBeVisible();
    });

    test('Send Push to All Guardians with INFO type', async ({ page }) => {
        const admin = new AdminPushNotificationsPage(page);

        await admin.selectTargetAudience('All Guardians');
        await admin.selectNotificationType('INFO');
        await admin.enterTitle('Info for Guardians');
        await admin.enterMessage('Important information for all guardians');
        await admin.sendPush();

        await expect(page).toHaveURL(/notifications/i);
        await expect(
            page.getByRole('button', { name: 'Send Push' })
        ).toBeVisible();
    });

    test('Send Push to All App Users with Student role filter', async ({ page }) => {
        const admin = new AdminPushNotificationsPage(page);

        await admin.selectTargetAudience('All App Users');
        await admin.selectRoleFilter('Student');
        await admin.enterTitle('Hi Students');
        await admin.enterMessage('Heyyy Students');
        await admin.sendPush();

        await expect(page).toHaveURL(/notifications/i);
        await expect(
            page.getByRole('button', { name: 'Send Push' })
        ).toBeVisible();
    });

    test('Send Push to All Guardians with message', async ({ page }) => {
        const admin = new AdminPushNotificationsPage(page);

        await admin.selectTargetAudience('All Guardians');
        await admin.enterTitle('Hii Parents');
        await admin.enterMessage('Hello GM');
        await admin.sendPush();

        await expect(page).toHaveURL(/notifications/i);
        await expect(
            page.getByRole('button', { name: 'Send Push' })
        ).toBeVisible();
    });

    test('Send ALERT Push to Single App User', async ({ page }) => {
        const admin = new AdminPushNotificationsPage(page);

        await admin.selectTargetAudience('Single App User');
        await admin.selectNotificationType('ALERT');
        await admin.enterUsername('mahankhanal5@gmail.com');
        await admin.enterTitle('Alert');
        await admin.enterMessage('Alert');

        await page.getByRole('button', { name: 'Send Push' }).click();

        await expect(page).toHaveURL(/notifications/i);
        await expect(
            page.getByRole('button', { name: 'Send Push' })
        ).toBeVisible();
    });

    test('Send Push - Empty Title', async ({ page }) => {
        const admin = new AdminPushNotificationsPage(page);

        await admin.enterMessage('Test message without title');
        await page.getByRole('button', { name: 'Send Push' }).click();

        await expect(
            page.getByText(/title.*required|enter.*title|required/i)
        ).toBeVisible();
    });

    test('Send Push - Empty Message', async ({ page }) => {
        const admin = new AdminPushNotificationsPage(page);

        await admin.enterTitle('Test title without message');
        await page.getByRole('button', { name: 'Send Push' }).click();

        await expect(
            page.getByText(/message.*required|enter.*message|required/i)
        ).toBeVisible();
    });
});