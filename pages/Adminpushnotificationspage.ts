import { Page } from '@playwright/test';

export class AdminPushNotificationsPage {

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

    async openPushNotifications() {
        await this.page
            .getByRole('link', { name: 'System & Security' })
            .click();

        await this.page
            .getByRole('link', { name: 'Push Notifications' })
            .click();
    }

    async selectTargetAudience(audience: string) {
        await this.page
            .getByRole('button', { name: /all users|all guardians|all app users|single app user/i })
            .click();

        await this.page
            .getByRole('menuitem', { name: audience })
            .click();
    }

    async selectNotificationType(type: string) {
        await this.page
            .getByRole('button', { name: /common|info|alert/i })
            .click();

        await this.page
            .getByRole('menuitem', { name: type })
            .click();
    }

    async selectRoleFilter(role: string) {
        await this.page
            .getByRole('button', { name: /all roles|student/i })
            .click();

        await this.page
            .getByRole('menuitem', { name: role })
            .click();
    }

    async enterUsername(username: string) {
        await this.page
            .getByRole('textbox', { name: 'ENTER USERNAME OR EMAIL' })
            .fill(username);
    }

    async enterTitle(title: string) {
        await this.page
            .getByRole('textbox', { name: 'ENTER PUSH TITLE' })
            .fill(title);
    }

    async enterMessage(message: string) {
        await this.page
            .getByRole('textbox', { name: 'WRITE PUSH MESSAGE...' })
            .fill(message);
    }

    async sendPush() {
        await this.page
            .getByRole('button', { name: 'Send Push' })
            .click();

        await this.page
            .getByRole('button', { name: 'Confirm Send' })
            .click();
    }
}