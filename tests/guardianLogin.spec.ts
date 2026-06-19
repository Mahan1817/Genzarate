import { test, expect } from '@playwright/test';
import { GuardianLoginPage } from '../pages/GuardianLoginPage';

test('Guardian Login via Magic Link', async ({ page }) => {

    const guardian = new GuardianLoginPage(page);

    await guardian.goto();
    await guardian.selectGuardianAccount();
    await guardian.enterEmail(process.env.GUARDIAN_EMAIL!);
    await guardian.requestMagicLink();

    // TODO: automate token reading via gmail-tester
    // await guardian.waitForManualTokenVerification();
    // await expect(page).toHaveURL(/guardian\/childprofile/i);

    await expect(
        page.getByText(/check your email|magic link sent|sent successfully/i)
    ).toBeVisible();
});

test('Guardian Login - Empty Email', async ({ page }) => {
    const guardian = new GuardianLoginPage(page);

    await guardian.goto();
    await guardian.selectGuardianAccount();

    const getMagicLinkBtn = page.getByRole('button', {
        name: 'Get Magic Link'
    });

   
    await expect(getMagicLinkBtn).toBeEnabled();

    await getMagicLinkBtn.click();

   
    await expect(page).not.toHaveURL(/otp|verify/i);
});

test('Guardian Login - Invalid Email Format', async ({ page }) => {
    const guardian = new GuardianLoginPage(page);

    await guardian.goto();
    await guardian.selectGuardianAccount();
    await guardian.enterEmail('notanemail');

    const getMagicLinkBtn = page.getByRole('button', {
        name: 'Get Magic Link'
    });

    
    await expect(getMagicLinkBtn).toBeEnabled();

    await getMagicLinkBtn.click();

    await expect(page).not.toHaveURL(/otp|verify/i);
});

test('Guardian Login - Unregistered Email', async ({ page }) => {
    const guardian = new GuardianLoginPage(page);

    await guardian.goto();
    await guardian.selectGuardianAccount();
    await guardian.enterEmail('unregistere_test_99999@example.com');
    await guardian.requestMagicLink();

  
    await expect(
        page.getByText(/check your email|enter the code|verification/i)
    ).toBeVisible();
});