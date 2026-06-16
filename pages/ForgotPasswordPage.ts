import { Page } from '@playwright/test';

export class ForgotPasswordPage {

    constructor(private page: Page) {}

    async openForgotPassword() {

        await this.page.getByRole('button', {
            name: 'Forgot Password?'
        }).click();

        await this.page.getByRole('button', {
            name: 'Forgot Password'
        }).click();
    }

    async sendOTP(email: string) {

        await this.page.getByRole('textbox', {
            name: 'Enter your email'
        }).fill(email);

        await this.page.getByRole('button', {
            name: 'Send OTP'
        }).click();
    }

    async waitForOTPVerification() {

        console.log(
            'Enter OTP manually in browser and verify it. Waiting 2 minutes...'
        );

        // Wait until New Password field appears
        await this.page.getByRole('textbox', {
            name: 'New password',
            exact: true
        }).waitFor({
            timeout: 120000
        });
    }

    async resetPassword(newPassword: string) {

        await this.page.getByRole('textbox', {
            name: 'New password',
            exact: true
        }).fill(newPassword);

        await this.page.getByRole('textbox', {
            name: 'Confirm new password'
        }).fill(newPassword);

        await this.page.getByRole('button', {
            name: 'Reset Password'
        }).click();
    }
}