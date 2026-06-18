import { Page, expect } from '@playwright/test';

export class InstitutionPage {

    constructor(private page: Page) {}

    async navigateToInstitutions() {
        await this.page.getByRole('link', { name: 'Management' }).click();
        await this.page.getByRole('link', { name: 'Institution' }).click();
        await expect(this.page.getByRole('heading', { name: 'Institutions' })).toBeVisible();
        await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
    }

    async addInstitute(name: string, code: string) {
        await this.page.getByRole('textbox', { name: 'Institute name' }).fill(name);
        await this.page.getByRole('textbox', { name: 'e.g. NYU' }).fill(code);
        await this.page.getByRole('button', { name: 'Add Institute' }).click();
    }

    private rowByName(name: string) {
        return this.page.locator('table tbody tr').filter({ hasText: name });
    }

    async editInstituteByName(name: string) {
        const row = this.rowByName(name);
        await row.locator('button').nth(0).click(); // pencil icon
    }

    async deleteInstituteByName(name: string) {
        const row = this.rowByName(name);
        await row.locator('button').nth(1).click(); // trash icon
        await this.page.getByRole('button', { name: 'Delete', exact: true }).click();
    }

    rowCount() {
        return this.page.locator('table tbody tr').count();
    }

    async getTableText() {
        return this.page.locator('table tbody').innerText();
    }

    async getVisibleErrorText(): Promise<string | null> {
        const possibleError = this.page.locator('[role="alert"], .toast, .text-destructive, .text-red-500');
        if (await possibleError.count() > 0) {
            return possibleError.first().innerText();
        }
        return null;
    }
}