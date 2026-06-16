import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';

import {
    validUser,
    recoveryData
} from '../fixtures/testData';

test('Reset Password Using OTP / Recovery Code', async ({ page }) => {

    const login = new LoginPage(page);
    const forgotPassword = new ForgotPasswordPage(page);

    await login.goto();

    await forgotPassword.openForgotPassword();

    await forgotPassword.sendOTP(
        recoveryData.email
    );

    console.log(
        'OTP has been sent. Enter OTP manually and click Resume.'
    );

    await page.pause();

    await forgotPassword.switchToRecoveryCode();

    console.log(
        'Enter Username, Recovery Code and click Verify manually. Then click Resume.'
    );

    await page.pause();

    await forgotPassword.resetPassword(
        recoveryData.newPassword
    );

    await login.login(
        validUser.username,
        recoveryData.newPassword
    );

    await expect(page).toHaveURL(
        /dashboard/i
    );
});