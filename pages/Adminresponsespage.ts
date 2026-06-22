import { Page } from '@playwright/test';

export class AdminResponsesPage {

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

    async openResponses() {
        await this.page
            .getByRole('link', { name: 'Engagement' })
            .click();

        await this.page
            .getByRole('link', { name: 'Responses' })
            .click();
    }

    async selectCorporate(name: string) {
        await this.page
            .getByRole('button', { name: /all corporates|choithrams|sony|ferrari|hilton/i })
            .click();

        await this.page
            .getByRole('menuitem', { name })
            .first()
            .click();
    }

    async selectSurvey(name: string) {
        await this.page
            .getByRole('button', { name: /select a survey/i })
            .click();

        await this.page
            .getByRole('menuitem', { name })
            .first()
            .click();
    }
}