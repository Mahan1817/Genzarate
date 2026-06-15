import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';

import {
    validUser,
    recoveryData
} from '../fixtures/testData';

test('Reset Password Using Recovery Code', async ({ page }) => {

    const login = new LoginPage(page);
    const forgotPassword = new ForgotPasswordPage(page);

    await login.goto();

    await forgotPassword.openForgotPassword();

    await forgotPassword.sendOTP(
        recoveryData.email
    );

    await forgotPassword.switchToRecoveryCode();

    await forgotPassword.verifyRecoveryCode(
        validUser.username,
        recoveryData.code
    );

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