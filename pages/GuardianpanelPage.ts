import { Page } from '@playwright/test';

export class GuardianPanelPage {

    constructor(private page: Page) {}

    async openChildProfile() {
        await this.page
            .getByRole('link', { name: 'Child Profile' })
            .click();
    }

    async openActivity() {
        await this.page
            .getByRole('link', { name: 'Activity' })
            .click();
    }

    async openConsentHistory() {
        await this.page
            .getByRole('link', { name: 'Consent History' })
            .click();
    }

    async revokeConsent() {
        await this.page
            .getByRole('button', { name: 'Revoke' })
            .click();
    }

    async approveConsent() {
        await this.page
            .getByRole('button', { name: 'Approve' })
            .click();
    }

    async openNotifications() {
        await this.page
            .getByRole('link', { name: 'Notifications' })
            .click();
    }

    async openPrivacyCenter() {
        await this.page
            .getByRole('link', { name: 'Privacy Center' })
            .click();
    }

    async openPortalSettings() {
        await this.page
            .getByRole('link', { name: 'Portal Settings' })
            .click();
    }

    async openActiveSessions() {
        await this.page
            .getByRole('link', { name: 'Active Sessions' })
            .click();
    }

    async clickRefresh() {
        await this.page
            .getByRole('button', { name: 'Refresh' })
            .click();
    }
}