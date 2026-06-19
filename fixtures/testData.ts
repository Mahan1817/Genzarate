export const validUser = {
  username: process.env.APP_USERNAME!,
  password: process.env.APP_PASSWORD!
};

export const adminUser = {
  username: process.env.ADMIN_USERNAME!,
  password: process.env.ADMIN_PASSWORD!
};

export const recoveryData = {
  email: process.env.RECOVERY_EMAIL!,
  newPassword: process.env.NEW_PASSWORD!
};

export const guardianData = {
  email: process.env.GUARDIAN_EMAIL!
};


export const surveyData = {
  feedback: `ThankYou_${Date.now()}`
};

export class TestData {

  static randomString(length = 6): string {
      return Math.random()
          .toString(36)
          .substring(2, 2 + length);
  }

  static randomEmail(): string {
      return `user_${Date.now()}@gmail.com`;
  }

  static randomUsername(): string {
      return `user_${this.randomString()}`;
  }

  static randomPassword(): string {
      return `Pass@${Date.now()}`;
  }

  static randomSurveyTitle(): string {
      return `Survey_${this.randomString()}`;
  }

  static randomSurveyDescription(): string {
      return `Auto generated survey description ${this.randomString()}`;
  }

  static randomQuestionText(): string {
      return `Auto generated question ${this.randomString()}?`;
  }

  static randomChoice(prefix: string): string {
      return `${prefix}_${this.randomString()}`;
  }

  static randomBounzPoints(): string {
      return String(Math.floor(Math.random() * 10) + 1);
  }
}