import { Page } from '@playwright/test';

export class AdminNavigationPage {

    constructor(private page: Page) {}

    async goto() {
        await this.page.goto(
            `${process.env.BASE_URL}/admin`
        );
    }

    async login(username: string, password: string) {
        await this.page
            .getByRole('textbox', { name: 'Admin username' })
            .fill(username);

        await this.page
            .getByRole('textbox', { name: 'Password' })
            .fill(password);

        await this.page
            .getByRole('button', { name: 'Sign In' })
            .click();
    }

    // Management
    async openClients() {
        await this.page.getByRole('link', { name: 'Management' }).click();
        await this.page.getByRole('link', { name: 'Clients' }).click();
    }

    async openInstitution() {
        await this.page.getByRole('link', { name: 'Management' }).click();
        await this.page.getByRole('link', { name: 'Institution' }).click();
    }

    async openWaitlist() {
        await this.page.getByRole('link', { name: 'Management' }).click();
        await this.page.getByRole('link', { name: 'Waitlist' }).click();
    }

    // Engagement
    async openSurveys() {
        await this.page.getByRole('link', { name: 'Engagement' }).click();
        await this.page.getByRole('link', { name: 'Surveys' }).click();
    }

    async openResponses() {
        await this.page.getByRole('link', { name: 'Engagement' }).click();
        await this.page.getByRole('link', { name: 'Responses' }).click();
    }

    async openBounzRewards() {
        await this.page.getByRole('link', { name: 'Engagement' }).click();
        await this.page.getByRole('link', { name: 'Bounz Rewards' }).click();
    }

    async openOffers() {
        await this.page.getByRole('link', { name: 'Engagement' }).click();
        await this.page.getByRole('link', { name: 'Offers' }).click();
    }

    async openFeedback() {
        await this.page.getByRole('link', { name: 'Engagement' }).click();
        await this.page.getByRole('link', { name: 'Feedback' }).click();
    }

    // System & Security
    async openDatabase() {
        await this.page.getByRole('link', { name: 'System & Security' }).click();
        await this.page.getByRole('link', { name: 'Database' }).click();
    }

    async openActiveSessions() {
        await this.page.getByRole('link', { name: 'System & Security' }).click();
        await this.page.getByRole('link', { name: 'Active Sessions' }).click();
    }

    async openSecurityLogs() {
        await this.page.getByRole('link', { name: 'System & Security' }).click();
        await this.page.getByRole('link', { name: 'Security Logs' }).click();
    }

    async openRoleAccess() {
        await this.page.getByRole('link', { name: 'System & Security' }).click();
        await this.page.getByRole('link', { name: 'Role Access' }).click();
    }
}