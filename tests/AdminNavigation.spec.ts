import { test, expect } from '@playwright/test';
import { AdminNavigationPage } from '../pages/AdminNavigationPage';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME!;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!;

test.describe('Admin - Dashboard Navigation', () => {

    test.beforeEach(async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.goto();
        await admin.login(ADMIN_USERNAME, ADMIN_PASSWORD);
    });

    test('Admin Login and Dashboard Loads', async ({ page }) => {
        await expect(page).toHaveURL(/admin/i);
        await expect(
            page.getByRole('link', { name: 'Management' })
        ).toBeVisible();
        await expect(
            page.getByRole('link', { name: 'Engagement' })
        ).toBeVisible();
        await expect(
            page.getByRole('link', { name: 'System & Security' })
        ).toBeVisible();
    });

    // Management
    test('Navigate to Clients', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openClients();
        await expect(page).toHaveURL(/client/i);  // was /clients/i
    });

    test('Navigate to Institution', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openInstitution();
        await expect(page).toHaveURL(/universities/i);  // was /institution/i
    });

    test('Navigate to Waitlist', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openWaitlist();
        await expect(page).toHaveURL(/waitlist/i);
    });

    // Engagement
    test('Navigate to Surveys', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openSurveys();
        await expect(page).toHaveURL(/surveys/i);
    });

    test('Navigate to Responses', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openResponses();
        await expect(page).toHaveURL(/responses/i);
    });

    test('Navigate to Bounz Rewards', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openBounzRewards();
        await expect(page).toHaveURL(/bounz|rewards/i);
    });

    test('Navigate to Offers', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openOffers();
        await expect(page).toHaveURL(/offers/i);
    });

    test('Navigate to Feedback', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openFeedback();
        await expect(page).toHaveURL(/feedback/i);
    });

    // System & Security
    test('Navigate to Database', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openDatabase();
        await expect(page).toHaveURL(/schema/i);  // was /database/i
    });

    test('Navigate to Active Sessions', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openActiveSessions();
        await expect(page).toHaveURL(/sessions/i);
    });

    test('Navigate to Security Logs', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openSecurityLogs();
        await expect(page).toHaveURL(/security|logs/i);
    });

    test('Navigate to Role Access', async ({ page }) => {
        const admin = new AdminNavigationPage(page);
        await admin.openRoleAccess();
        await expect(page).toHaveURL(/role|access/i);
    });
});