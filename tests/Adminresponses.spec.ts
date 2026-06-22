import { test, expect } from '@playwright/test';
import { AdminResponsesPage } from '../pages/AdminResponsesPage';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME!;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!;

test.describe('Admin - Engagement Responses', () => {

    test.beforeEach(async ({ page }) => {
        const admin = new AdminResponsesPage(page);
        await admin.goto();
        await admin.login(ADMIN_USERNAME, ADMIN_PASSWORD);
        await admin.openResponses();
    });

    test('Responses Page Loads', async ({ page }) => {
        await expect(page).toHaveURL(/responses/i);
    });

    test('Filter by Choithrams and select survey', async ({ page }) => {
        const admin = new AdminResponsesPage(page);

        await admin.selectCorporate('Choithrams');
        await admin.selectSurvey('Survey_eiebnc (draft)');

        await expect(page).toHaveURL(/responses/i);
    });

    test('Filter by Sony Group Corporation and select survey', async ({ page }) => {
        const admin = new AdminResponsesPage(page);

        await admin.selectCorporate('Sony Group Corporation');
        await admin.selectSurvey('[SEED HIDDEN] Sony Future');

        await expect(page).toHaveURL(/responses/i);
    });

    test('Filter by Ferrari S.p.A. and select survey', async ({ page }) => {
        const admin = new AdminResponsesPage(page);

        await admin.selectCorporate('Ferrari S.p.A.');
        await admin.selectSurvey('[SEED HIDDEN] Ferrari Future');

        await expect(page).toHaveURL(/responses/i);
    });

    test('Filter by Hilton Hotels & Resorts and select survey', async ({ page }) => {
        const admin = new AdminResponsesPage(page);

        await admin.selectCorporate('Hilton Hotels & Resorts');
        await admin.selectSurvey('[SEED HIDDEN] Hilton Future');

        await expect(page).toHaveURL(/responses/i);
    });
});