import { Page } from '@playwright/test';

export class AdminLoginPage {

    constructor(private page: Page) {}

    async goto() {
        await this.page.goto(
            `${process.env.BASE_URL}/admin`
        );
    }

    async enterUsername(username: string) {
        await this.page
            .getByRole('textbox', {
                name: 'Admin username'
            })
            .fill(username);
    }

    async enterPassword(password: string) {
        await this.page
            .getByRole('textbox', {
                name: 'Password'
            })
            .fill(password);
    }

    async clickSignIn() {
        await this.page
            .getByRole('button', {
                name: 'Sign In'
            })
            .click();
    }

    async login(
        username: string,
        password: string
    ) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickSignIn();
    }
}