import { Page } from '@playwright/test';

export class ForgotPasswordPage {

    constructor(private page: Page) {}

    async openForgotPassword() {

        await this.page
            .getByRole('button', {
                name: 'Forgot Password?'
            })
            .click();

        await this.page
            .getByRole('button', {
                name: 'Forgot Password'
            })
            .click();
    }

    async sendOTP(email: string) {

        await this.page
            .getByRole('textbox', {
                name: 'Enter your email'
            })
            .fill(email);

        await this.page
            .getByRole('button', {
                name: 'Send OTP'
            })
            .click();
    }

    async switchToRecoveryCode() {

        await this.page
            .getByRole('button', {
                name: 'Recovery Code'
            })
            .click();
    }

    async verifyRecoveryCode(
        username: string,
        recoveryCode: string
    ) {

        await this.page
            .getByRole('textbox', {
                name: 'Enter your username'
            })
            .fill(username);

        await this.page
            .getByRole('textbox', {
                name: 'XXXX-XXXX-XXXX-XXXX'
            })
            .fill(recoveryCode);

        await this.page
            .getByRole('button', {
                name: 'Verify'
            })
            .click();
    }

    async resetPassword(
        newPassword: string
    ) {

        await this.page
            .getByRole('textbox', {
                name: 'New password',
                exact: true
            })
            .fill(newPassword);

        await this.page
            .getByRole('textbox', {
                name: 'Confirm new password'
            })
            .fill(newPassword);

        await this.page
            .getByRole('button', {
                name: 'Reset Password'
            })
            .click();
    }
}