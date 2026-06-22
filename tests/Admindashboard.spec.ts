import { test } from '@playwright/test';
import { AdminDashboardPage } from '../pages/Admindashboard';

test('Admin Dashboard - Filters and Download', async ({ page }) => {
  const dashboard = new AdminDashboardPage(page);

  await dashboard.goto();
  await dashboard.login('test_superadmin', 'TestPass123!@#SuperAdmin2024Secure');
  await page.waitForURL('**/admin/dashboard**');

  await dashboard.applyFilters();
  await dashboard.applyDateRange('6/1/2026', '6/30/2026');
  await dashboard.verifyFiltersApplied();
  await dashboard.downloadCharts();
});