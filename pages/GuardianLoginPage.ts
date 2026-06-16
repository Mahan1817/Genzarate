import { Page } from '@playwright/test';

export class GuardianLoginPage {

    constructor(private page: Page) {}

    async goto() {
        await this.page.goto(
            'https://testgenzarate.aigeeks.dev/account-type'
        );
    }

    async selectGuardianAccount() {
        await this.page
            .getByRole('link', {
                name: 'Guardian Account'
            })
            .click();
    }

    async enterEmail(email: string) {
        await this.page
            .getByRole('textbox', {
                name: 'name@example.com'
            })
            .fill(email);
    }

    async requestMagicLink() {
        await this.page
            .getByRole('button', {
                name: 'Get Magic Link'
            })
            .click();
    }

    async waitForManualTokenVerification() {

        console.log(
            'Paste the token manually and click Verify & Enter Dashboard'
        );

        await this.page.waitForURL(
            /guardian\/childprofile/i,
            {
                timeout: 300000 // 5 minutes
            }
        );
    }
}