import { test } from '@playwright/test';
import { SurveyPage } from '../pages/SurveyPage';
import { adminUser, TestData } from '../fixtures/testData';


test.describe.serial('Admin Survey Lifecycle', () => {


    test.beforeEach(async ({ page }) => {

        const survey = new SurveyPage(page);

        await survey.loginAsSuperAdmin(
            adminUser.username,
            adminUser.password
        );

        await survey.navigateToSurveys();

    });



    test('Create Survey', async ({ page }) => {

        const survey = new SurveyPage(page);


        const surveyTitle = TestData.randomSurveyTitle();
        const surveyDescription = TestData.randomSurveyDescription();
        const questionText = TestData.randomQuestionText();
        const firstChoice = TestData.randomChoice('Good');
        const secondChoice = TestData.randomChoice('Better');


        await survey.clickAddSurvey();

        await survey.fillTitle(surveyTitle);

        await survey.fillDescription(surveyDescription);

        await survey.selectDateByLabel(
            'Friday, June 26th, 2026'
        );

        await survey.fillBounzPoints(
            TestData.randomBounzPoints()
        );

        await survey.fillQuestionText(questionText);

        await survey.fillFirstChoice(firstChoice);

        await survey.addChoice(secondChoice);

        await survey.saveSurvey();

        await survey.confirmSave();

    });

});