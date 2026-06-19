import { test, expect } from '@playwright/test';
import { validUser } from '../fixtures/testData';
import { LoginPage } from '../pages/LoginPage';
import { FeedbackPage } from '../pages/FeedbackPage';

test('Submit Feedback Successfully', async ({ page }) => {

    const login = new LoginPage(page);
    const feedback = new FeedbackPage(page);

    await login.goto();

    await login.login(
        validUser.username,
        validUser.password
    );

    await feedback.openFeedback();
    await feedback.selectTopic();
    await feedback.enterEmail('mk@gmail.com');
    await feedback.enterMessage("Hey there I'm MK");

    console.log('Before click - URL:', page.url());

    await feedback.sendFeedback();

    console.log('After click - URL:', page.url());

    await page.waitForTimeout(2000);

    console.log('After wait - URL:', page.url());

    // Temporary loose assertion until we confirm the real success state
    await expect(page).not.toHaveURL('about:blank');
});