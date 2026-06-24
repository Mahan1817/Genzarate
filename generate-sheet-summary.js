const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

const SPREADSHEET_ID = '1lc_EDZZtnordMj50DmPbzrtmkQyNBjG6fUEhnjRPxjY'; // from sheet URL
const CREDENTIALS_PATH = path.join(__dirname, 'genzarate-qa-8e0b7f045082.json');
const REPORT_PATH = path.join(__dirname, 'playwright-report', 'results.json');

const BVT_MAP = {
  'login.spec.ts':                    'BVT Scenario 1: Login',
  'signup.spec.ts':                   'BVT Scenario 2: Student Registration',
  'dashboard.spec.ts':                'BVT Scenario 3: Dashboard Navigation',
  'earnMore.spec.ts':                 'BVT Scenario 4: Earn More / Survey',
  'feedback.spec.ts':                 'BVT Scenario 5: Feedback Submission',
  'leaderboard.spec.ts':              'BVT Scenario 6: Leaderboard',
  'myActivity.spec.ts':               'BVT Scenario 7: My Activity',
  'notifications.spec.ts':            'BVT Scenario 8: Notifications',
  'settings.spec.ts':                 'BVT Scenario 9: Settings',
  'SignoutPage.spec.ts':              'BVT Scenario 10: Logout',
  'forgotPassword.spec.ts':           'BVT Scenario 11: Forgot Password',
  'guardianLogin.spec.ts':            'BVT Scenario 12: Guardian Login',
  'adminLogin.spec.ts':               'BVT Scenario 13: Admin Login',
  'Admindashboard.spec.ts':           'BVT Scenario 14: Admin Dashboard',
  'AdminNavigation.spec.ts':          'BVT Scenario 15: Admin Navigation',
  'Adminpushnotifications.spec.ts':   'BVT Scenario 16: Admin Push Notifications',
  'Adminresponses.spec.ts':           'BVT Scenario 17: Admin Responses',
  'clients.spec.ts':                  'BVT Scenario 18: Clients',
  'institutions.spec.ts':             'BVT Scenario 19: Institutions',
  'survey.spec.ts':                   'BVT Scenario 20: Survey',
  'dailyQuest.spec.ts':               'BVT Scenario 21: Daily Quest',
  'Guardianpanel.spec.ts':            'BVT Scenario 22: Guardian Panel',
};

async function authorize() {
  const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH));
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
  return auth;
}

function parseReport() {
  if (!fs.existsSync(REPORT_PATH)) {
    console.error('\n❌  Report not found at:', REPORT_PATH);
    console.error('   Run this first:\n');
    console.error('   npx playwright test --reporter=json | Out-File -Encoding utf8 playwright-report/results.json\n');
    process.exit(1);
  }

  const raw = fs.readFileSync(REPORT_PATH, 'utf-8');
  const jsonStart = raw.indexOf('\n{') + 1;
  const report = JSON.parse(raw.slice(jsonStart));

  function collectSpecs(suite) {
    const specs = [];
    if (suite.specs) specs.push(...suite.specs);
    if (suite.suites) suite.suites.forEach(s => specs.push(...collectSpecs(s)));
    return specs;
  }

  const scenarios = {};
  for (const suite of report.suites || []) {
    const fileName = path.basename(suite.file || suite.title || '');
    const label = BVT_MAP[fileName] || fileName;

    if (!scenarios[label]) scenarios[label] = { pass: 0, fail: 0, tests: [] };

    for (const spec of collectSpecs(suite)) {
      const passed = spec.tests?.every(t =>
        t.results?.every(r => r.status === 'passed')
      );
      const status = passed ? 'pass' : 'fail';
      scenarios[label][status]++;
      scenarios[label].tests.push({ title: spec.title, status });
    }
  }

  const startTime = new Date(report.stats?.startTime || Date.now());
  const dateStr = startTime.toLocaleDateString('en-US', {
    month: 'numeric', day: 'numeric', year: 'numeric'
  });
  const timeStr = startTime.toLocaleTimeString('en-US', {
    hour: 'numeric', minute: '2-digit', hour12: true
  });

  return { scenarios, dateTime: `${dateStr} - ${timeStr}` };
}

async function uploadToSheets() {
  const auth = await authorize();
  const sheets = google.sheets({ version: 'v4', auth });
  const { scenarios, dateTime } = parseReport();

  // ── Build headers row ────────────────────────────────────────────────
  const headers = ['DATE & TIME', ...Object.keys(scenarios)];

  // ── Build values row ─────────────────────────────────────────────────
  const values = [
    dateTime,
    ...Object.values(scenarios).map(data => {
      const lines = [`Pass - ${data.pass} cases, Fail - ${data.fail} cases`];
      data.tests.forEach((t, i) => {
        const flag = t.status === 'fail' ? ' (fail)' : '';
        lines.push(`TC-${String(i + 1).padStart(3, '0')} - ${t.title}${flag}`);
      });
      return lines.join('\n');
    }),
  ];

  // ── Check if headers already exist ──────────────────────────────────
  const existing = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: 'Sheet1!A1:A1',
  });

  const hasHeaders = existing.data.values && existing.data.values.length > 0;

  if (!hasHeaders) {
    // Write headers first time only
    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Sheet1!A1',
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: { values: [headers] },
    });
  }

  // ── Append new results row ───────────────────────────────────────────
  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: 'Sheet1!A1',
    valueInputOption: 'RAW',
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values: [values] },
  });

  // ── Print summary ────────────────────────────────────────────────────
  const totalPass = Object.values(scenarios).reduce((s, d) => s + d.pass, 0);
  const totalFail = Object.values(scenarios).reduce((s, d) => s + d.fail, 0);

  console.log('\n✅  Results uploaded to Google Sheet successfully!');
  console.log(`📊  Total: ${totalPass + totalFail} tests — ✅ ${totalPass} passed  ❌ ${totalFail} failed`);
  console.log(`🕐  Run time: ${dateTime}\n`);
}

uploadToSheets().catch(console.error);