import { Page, expect } from '@playwright/test';

export class DailyQuestPage {
  constructor(private page: Page) {}

  async openDailyQuest() {
    await this.page.getByRole('link', { name: 'Engagement' }).click();
  }

  async clickAddDailyQuest() {
    await this.page
      .getByRole('button', { name: 'Add Daily Quest' })
      .click();
  }

  async createDailyQuest() {
    // Question 1
    await this.page
      .getByRole('textbox', {
        name: 'Type your question here...',
      })
      .fill('Hey There');

    await this.page
      .getByRole('textbox', {
        name: 'Choice',
      })
      .first()
      .fill('Hey');

    // Question 2
    await this.page
      .getByRole('button', {
        name: 'Add Question',
      })
      .click();

    await this.page
      .getByRole('textbox', {
        name: 'Type your question here...',
      })
      .nth(1)
      .fill('Hey, how u doing');

    await this.page
      .getByRole('textbox', {
        name: 'Choice',
      })
      .nth(1)
      .fill("I'm doing fine");

    await this.page
      .getByRole('button', {
        name: 'Save Daily Quest',
      })
      .click();
  }

  async verifyQuestCreated() {
    await expect(this.page.getByText(/Day/i)).toBeVisible();
  }
}