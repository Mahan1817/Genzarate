import { Page } from '@playwright/test';

export class SurveyPage {

    constructor(private page: Page) {}

    async loginAsSuperAdmin(username: string, password: string) {

        await this.page.goto(`${process.env.BASE_URL}/admin`);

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


    async navigateToSurveys() {

        await this.page
            .getByRole('link', { name: 'Management' })
            .click();

        await this.page
            .getByRole('link', { name: 'Engagement' })
            .click();

        await this.page
            .getByRole('link', { name: 'Surveys' })
            .click();
    }


    async clickAddSurvey() {
        await this.page
            .getByRole('button', { name: 'Add Survey' })
            .click();
    }


    async fillTitle(title: string) {

        await this.page
            .getByRole('textbox', { name: 'Title' })
            .fill(title);
    }


    async fillDescription(description: string) {

        await this.page
            .getByRole('textbox', { name: 'Add a description...' })
            .fill(description);
    }


    async selectDateByLabel(label: string) {

        await this.page
            .getByRole('button')
            .nth(4)
            .click();
    
        await this.page.waitForTimeout(500);
    
        console.log(await this.page.locator('body').innerText());
    
        await this.page
            .getByRole('button', { name: label })
            .click();
    }


    async fillBounzPoints(points: string) {

        await this.page
            .getByPlaceholder('5')
            .fill(points);
    }


    async fillQuestionText(question: string) {

        await this.page
            .getByRole('textbox', { name: 'Type your question here...' })
            .fill(question);
    }


    async fillFirstChoice(choice: string) {

        await this.page
            .getByRole('textbox', { name: 'Choice' })
            .fill(choice);
    }


    async addChoice(choice: string) {

        await this.page
            .getByRole('button', { name: 'Add Choice' })
            .click();

        await this.page
            .getByRole('textbox', { name: 'Choice 2' })
            .fill(choice);
    }


    async saveSurvey() {

        await this.page
            .getByRole('button', { name: 'Save Survey' })
            .click();
    }


    async confirmSave() {

        await this.page
            .getByRole('button', { name: 'Confirm & Save' })
            .click();

        await this.page.waitForLoadState('networkidle');
    }
}