import { Page, expect } from '@playwright/test';

export class AdminDashboardPage {

    constructor(private page: Page) {}

    async goto() {
        await this.page.goto(`${process.env.BASE_URL}/admin`);
    }

    async login(username: string, password: string) {
        await this.page.getByRole('textbox', { name: 'Admin username' }).fill(username);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
        await this.page.getByRole('button', { name: 'Sign In' }).click();
    }

    async applyFilters() {
        await this.page.getByRole('button', { name: 'Role' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('option', { name: 'Student' }).click();
        await this.page.waitForTimeout(500);

        await this.page.getByRole('button', { name: 'Age Group' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('option', { name: '13-17' }).click();
        await this.page.waitForTimeout(500);

        await this.page.getByRole('button', { name: 'Institution' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('option', { name: 'ABC Private School' }).first().click();
        await this.page.waitForTimeout(500);

        await this.page.getByRole('button', { name: 'Location' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('option', { name: 'Dubai' }).click();
        await this.page.waitForTimeout(500);

        await this.page.getByRole('button', { name: 'Gender' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('option', { name: 'Male', exact: true }).click();
        await this.page.waitForTimeout(500);

        await this.page.getByRole('button', { name: 'Nations' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('textbox', { name: 'Search country...' }).fill('nep');
        await this.page.waitForTimeout(500);
        await this.page.getByRole('option', { name: 'Nepal' }).click();
        await this.page.waitForTimeout(500);
    }

    async applyDateRange(startDay: string, endDay: string) {
        await this.page.getByRole('button', { name: 'Start Date' }).first().click();
        await this.page.locator(`button[data-day="${startDay}"]`).first().click();
        await this.page.waitForTimeout(500);

        await this.page.getByRole('button', { name: 'End Date' }).first().click();
        await this.page.locator(`button[data-day="${endDay}"]`).first().click();
        await this.page.waitForTimeout(500);
    }

    async verifyFiltersApplied() {
        await expect(this.page.locator('text=Student').first()).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('text=13-17').first()).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('text=Dubai').first()).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('text=Male').first()).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('text=Nepal').first()).toBeVisible({ timeout: 10000 });
    }

    async downloadCharts() {
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole('button', { name: 'Download Charts' }).click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBeTruthy();
    }
}