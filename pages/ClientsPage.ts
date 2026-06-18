import { Page, expect } from '@playwright/test';

export class ClientsPage {

    constructor(private page: Page) {}

    async navigateToClients() {
        await this.page.getByRole('link', { name: 'Management' }).click();
        await this.page.getByRole('link', { name: 'Clients' }).click();
        // Ensure the client list has actually loaded before any test proceeds,
        // otherwise immediate .count() calls downstream can read 0 elements.
        await expect(
            this.page.getByRole('button', { name: 'Delete Client' }).first()
        ).toBeVisible({ timeout: 10000 });
    }

    async openNewClientForm() {
        await this.page.getByRole('button', { name: 'New' }).click();
        await this.page.getByText('New Client', { exact: true }).click();
    }

    async fillClientForm(data: {
        companyName: string;
        repName: string;
        email: string;
        location: string;
        website: string;
        sector: string;
        sectorOption: string;
        phone: string;
        region: string;
        address: string;
    }) {
        await this.page.getByRole('textbox', { name: 'Acme Corp' }).fill(data.companyName);
        await this.page.getByRole('textbox', { name: "Company representative's name" }).fill(data.repName);
        await this.page.getByRole('textbox', { name: 'email@example.com' }).fill(data.email);
        await this.page.getByRole('textbox', { name: 'Search or add sector...' }).fill(data.sector);
        await this.page.getByRole('button', { name: data.sectorOption }).click();
        await this.page.getByRole('textbox', { name: 'https://example.com' }).fill(data.website);
        await this.page.getByRole('textbox', { name: 'City, country' }).fill(data.location);
        await this.page.getByRole('textbox', { name: 'e.g. North America, EMEA' }).fill(data.region);
        await this.page.getByRole('textbox', { name: '+1 555 000' }).fill(data.phone);
        await this.page.getByRole('textbox', { name: 'Street, city, postal code,' }).fill(data.address);
    }

    async submitAddClient() {
        await this.page.getByRole('button', { name: 'Add Client' }).click();
    }

    async openEditFirstClient() {
        await this.page.getByRole('button', { name: 'Edit Client' }).first().click();
    }

    async editRepName(name: string) {
        const field = this.page.locator(
            '.bg-card.border.border-border.rounded-2xl > .space-y-4 > .grid > div:nth-child(2) > .w-full'
        );
        await field.fill(name);
    }

    async editRegion(region: string) {
        const field = this.page.locator(
            '.bg-card.border.border-border.rounded-2xl > .space-y-4 > .grid > div:nth-child(4) > .w-full'
        );
        await field.fill(region);
    }

    async saveChanges() {
        await this.page.getByRole('button', { name: 'Save Changes' }).click();
    }

    async deleteFirstClient() {
        await this.page.getByRole('button', { name: 'Delete Client' }).first().click();
        await this.page.getByRole('button', { name: 'Delete', exact: true }).click();
    }
}