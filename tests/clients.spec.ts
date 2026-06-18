import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { ClientsPage } from '../pages/ClientsPage';
import { adminUser } from '../fixtures/testData';

test.describe('Clients Module', () => {

    test.beforeEach(async ({ page }) => {
        const adminLogin = new AdminLoginPage(page);
        await adminLogin.goto();
        await adminLogin.login(adminUser.username, adminUser.password);
        await page.waitForURL(/\/admin\/dashboard/, { timeout: 10000 });

        const clients = new ClientsPage(page);
        await clients.navigateToClients();
        await expect(page).toHaveURL(/admin\/client/i, { timeout: 10000 });
    });

    test('Create a new client', async ({ page }) => {
        const clients = new ClientsPage(page);

        await clients.openNewClientForm();
        await clients.fillClientForm({
            companyName: 'Ai Geeks',
            repName: 'MK',
            email: 'mahankhanal5@gmail.com',
            location: 'Kathmandu, Nepal',
            website: 'https://www.aigeeks.dev',
            sector: 'gaming',
            sectorOption: 'Gaming - Digital Gaming',
            phone: '+9771234567890',
            region: 'Dubai',
            address: 'Kathmandu, Nepal',
        });
        await clients.submitAddClient();

        await expect(page.getByText('Ai Geeks', { exact: true })).toBeVisible();
    });

    test('Edit an existing client', async ({ page }) => {
        const clients = new ClientsPage(page);

        await clients.openEditFirstClient();
        await clients.editRepName('Mahan Khanal');
        await clients.editRegion('Nepal');
        await clients.saveChanges();

        // exact: true avoids matching the substring inside the
        // "Categories saved here appear in survey questions for Mahan Khanal." helper text
        await expect(page.getByText('Mahan Khanal', { exact: true })).toBeVisible();
    });

    test('Delete a client', async ({ page }) => {
        const clients = new ClientsPage(page);

        const deleteButtons = page.getByRole('button', { name: 'Delete Client' });

        // Wait for the list to be fully loaded before counting,
        // since .count() does not auto-wait like .click() does.
        await expect(deleteButtons.first()).toBeVisible();
        const rowsBefore = await deleteButtons.count();

        await clients.deleteFirstClient();

        await expect(deleteButtons).toHaveCount(rowsBefore - 1);
    });
});