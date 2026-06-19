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
    await feedback.sendFeedback();

    // Adjust this text once you confirm the exact success message shown
    await expect(
        page.getByText(/thank you|feedback submitted|sent successfully|success/i)
    ).toBeVisible({ timeout: 10000 });
});