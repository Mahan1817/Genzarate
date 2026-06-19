import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';

import {
    validUser,
    recoveryData
} from '../fixtures/testData';

test('Reset Password Using OTP', async ({ page }) => {

    const login = new LoginPage(page);
    const forgotPassword = new ForgotPasswordPage(page);

    await login.goto();
    await forgotPassword.openForgotPassword();
    await forgotPassword.sendOTP(recoveryData.email);

    await expect(
        page.getByText(/the otp has been sent to your registered email/i)
    ).toBeVisible();
});

test('Forgot Password - Empty Email', async ({ page }) => {

    const login = new LoginPage(page);

    await login.goto();

    await page.getByRole('button', { name: 'Forgot Password?' }).click();
    await page.getByRole('button', { name: 'Forgot Password' }).click();
    await page.getByRole('button', { name: 'Send OTP' }).click();

    await expect(
        page.getByText(/email is required/i)
    ).toBeVisible();
});

test('Forgot Password - Invalid Email Format', async ({ page }) => {

    const login = new LoginPage(page);

    await login.goto();

    await page.getByRole('button', { name: 'Forgot Password?' }).click();
    await page.getByRole('button', { name: 'Forgot Password' }).click();

    await page.getByRole('textbox', { name: 'Enter your email' }).fill('notanemail');
    await page.getByRole('button', { name: 'Send OTP' }).click();

    await expect(
        page.getByRole('textbox', { name: 'New password', exact: true })
    ).not.toBeVisible();
});

test('Forgot Password - Unregistered Email', async ({ page }) => {

    const login = new LoginPage(page);
    const forgotPassword = new ForgotPasswordPage(page);

    await login.goto();
    await forgotPassword.openForgotPassword();
    await forgotPassword.sendOTP('unregistered_test_99999@example.com');

    await expect(
        page.getByText(/not found|not registered|no account/i)
    ).toBeVisible();
});