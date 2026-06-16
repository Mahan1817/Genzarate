import { test, expect } from '@playwright/test';
import { GuardianLoginPage } from '../pages/GuardianLoginPage';

test('Guardian Login via Magic Link', async ({ page }) => {

    const guardian = new GuardianLoginPage(page);

    await guardian.goto();

    await guardian.selectGuardianAccount();

    await guardian.enterEmail(
        process.env.GUARDIAN_EMAIL!
    );

    await guardian.requestMagicLink();

    await guardian.waitForManualTokenVerification();

    await expect(page.url()).toContain(
        '/guardian/childprofile'
    );
});

test('Guardian Login - Empty Email', async ({ page }) => {

    const guardian = new GuardianLoginPage(page);

    await guardian.goto();

    await guardian.selectGuardianAccount();

    const getMagicLinkBtn = page.getByRole('button', {
        name: 'Get Magic Link'
    });

    await expect(getMagicLinkBtn).toBeDisabled();
});

test('Guardian Login - Invalid Email Format', async ({ page }) => {

    const guardian = new GuardianLoginPage(page);

    await guardian.goto();

    await guardian.selectGuardianAccount();

    await guardian.enterEmail('notanemail');

    const getMagicLinkBtn = page.getByRole('button', {
        name: 'Get Magic Link'
    });

    await expect(getMagicLinkBtn).toBeDisabled();
});

test('Guardian Login - Unregistered Email', async ({ page }) => {

    const guardian = new GuardianLoginPage(page);

    await guardian.goto();

    await guardian.selectGuardianAccount();

    await guardian.enterEmail('unregistered_test_99999@example.com');

    await guardian.requestMagicLink();

    await expect(
        page.getByText(/not found|not registered|no account/i)
    ).toBeVisible();
});