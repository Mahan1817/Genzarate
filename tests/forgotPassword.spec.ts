import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';

import {
    validUser,
    recoveryData
} from '../fixtures/testData';

test('Reset Password Using OTP', async ({ page }) => {

    test.setTimeout(150000); // allow time for manual OTP entry

    const login = new LoginPage(page);
    const forgotPassword = new ForgotPasswordPage(page);

    await login.goto();

    await forgotPassword.openForgotPassword();

    await forgotPassword.sendOTP(
        recoveryData.email
    );

    // Enter OTP manually from email
    await forgotPassword.waitForOTPVerification();

    await forgotPassword.resetPassword(
        recoveryData.newPassword
    );

    await login.login(
        validUser.username,
        recoveryData.newPassword
    );

    await expect(page).toHaveURL(/dashboard/i);
});

test('Forgot Password - Empty Email', async ({ page }) => {

    const login = new LoginPage(page);

    await login.goto();

    await page.getByRole('button', {
        name: 'Forgot Password?'
    }).click();

    await page.getByRole('button', {
        name: 'Forgot Password'
    }).click();

    const sendOtpBtn = page.getByRole('button', {
        name: 'Send OTP'
    });

    await sendOtpBtn.click();

   
    await expect(
        page.getByText(/email is required/i)
    ).toBeVisible();
});

test('Forgot Password - Invalid Email Format', async ({ page }) => {

    const login = new LoginPage(page);

    await login.goto();

    await page.getByRole('button', {
        name: 'Forgot Password?'
    }).click();

    await page.getByRole('button', {
        name: 'Forgot Password'
    }).click();

    await page.getByRole('textbox', {
        name: 'Enter your email'
    }).fill('notanemail');

    await page.getByRole('button', {
        name: 'Send OTP'
    }).click();

   
    await expect(
        page.getByRole('textbox', {
            name: 'New password',
            exact: true
        })
    ).not.toBeVisible();
});

test('Forgot Password - Unregistered Email', async ({ page }) => {

    const login = new LoginPage(page);
    const forgotPassword = new ForgotPasswordPage(page);

    await login.goto();

    await forgotPassword.openForgotPassword();

    await forgotPassword.sendOTP(
        'unregistered_test_99999@example.com'
    );

    await expect(
        page.getByText(/not found|not registered|no account/i)
    ).toBeVisible();
});

test('Forgot Password - Password Mismatch on Reset', async ({ page }) => {

    test.setTimeout(150000); // allow time for manual OTP entry

    const login = new LoginPage(page);
    const forgotPassword = new ForgotPasswordPage(page);

    await login.goto();

    await forgotPassword.openForgotPassword();

    await forgotPassword.sendOTP(
        recoveryData.email
    );

    await forgotPassword.waitForOTPVerification();

    await page.getByRole('textbox', {
        name: 'New password',
        exact: true
    }).fill('NewPass@123');

    await page.getByRole('textbox', {
        name: 'Confirm new password'
    }).fill('DifferentPass@999');

    await page.getByRole('button', {
        name: 'Reset Password'
    }).click();

    await expect(
        page.getByText(/password.*match|do not match|mismatch/i)
    ).toBeVisible();
});