import { test } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { DailyQuestPage } from '../pages/DailyQuestPage';
import { adminUser } from '../fixtures/testData';

test('Create Daily Quest', async ({ page }) => {
  const loginPage = new AdminLoginPage(page);
  const dailyQuestPage = new DailyQuestPage(page);

  await loginPage.goto();

  await loginPage.login(
    adminUser.username,
    adminUser.password
  );

  await dailyQuestPage.openDailyQuest();
  await dailyQuestPage.clickAddDailyQuest();
  await dailyQuestPage.createDailyQuest();
  await dailyQuestPage.verifyQuestCreated();
});