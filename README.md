## Installation

npm install

npx playwright install

## Run Tests

npx playwright test

## Open Report

npx playwright show-report

# .env
BASE_URL=https://testgenzarate.aigeeks.dev
APP_USERNAME=your_username_here
APP_PASSWORD=your_password_here

# Forgot Password

RECOVERY_EMAIL=your_email_here
NEW_PASSWORD=your_new_password_here

# Guardian Login

GUARDIAN_EMAIL=your_guardian_email_here


# Generate Report & Upload to Google Sheets

## Prerequisites

* Node.js installed
* Install Google APIs package:
  npm install googleapis
* Place `genzarate-qa-8e0b7f045082.json` in the project root directory
* Share the Google Sheet with:
  [playwright-qa@genzarate-qa.iam.gserviceaccount.com](mailto:playwright-qa@genzarate-qa.iam.gserviceaccount.com)
  (Editor access required)

## Step 1: Run Playwright Tests and Generate JSON Report


npx playwright test --reporter=json | Out-File -Encoding utf8 playwright-report/results.json


## Step 2: Upload Results to Google Sheets

node generate-sheet-summary.js

## Uploaded Data

* Test execution date and time
* BVT scenarios
* Pass/Fail count for each scenario
* Individual test case results
* Historical results (new row added for each run)

## Google Sheet

https://docs.google.com/spreadsheets/d/1lc_EDZZtnordMj50DmPbzrtmkQyNBjG6fUEhnjRPxjY/edit
