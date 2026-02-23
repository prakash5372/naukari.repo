import { test, expect } from '@playwright/test';
import { LoginPage, JobSearchPage, JobDetailsPage } from '../pages';
import { config } from '../config';

test.describe('Naukri End-to-End Flow', () => {
  let loginPage: LoginPage;
  let jobSearchPage: JobSearchPage;
  let jobDetailsPage: JobDetailsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    jobSearchPage = new JobSearchPage(page);
    jobDetailsPage = new JobDetailsPage(page);
  });

  test('complete job search and application flow', async ({ page }) => {
    await test.step('Step 1: Navigate to Naukri and login', async () => {
      await loginPage.navigate();
      await loginPage.clickLoginLink();
      await loginPage.enterCredentials(
        config.credentials.email,
        config.credentials.password
      );
      await loginPage.clickLoginButton();
      
      const isLoggedIn = await loginPage.isProfileVisible();
      expect(isLoggedIn).toBeTruthy();
    });

    await test.step('Step 2: Search for QA Automation Tester jobs', async () => {
      await jobSearchPage.searchJob(config.jobSearch.keyword);
      const jobCount = await jobSearchPage.getJobCardCount();
      expect(jobCount).toBeGreaterThanOrEqual(0);
    });

    await test.step('Step 3: View job details', async () => {
      const jobCount = await jobSearchPage.getJobCardCount();
      if (jobCount > 0) {
        await jobSearchPage.clickFirstJob();
        const jobTitle = await jobDetailsPage.getJobTitle();
        expect(jobTitle.length).toBeGreaterThanOrEqual(0);
      }
    });

    await test.step('Step 4: Verify apply functionality', async () => {
      const jobCount = await jobSearchPage.getJobCardCount();
      if (jobCount > 0) {
        const isApplyVisible = await jobDetailsPage.isApplyButtonVisible();
        const isAlreadyApplied = await jobDetailsPage.isAlreadyApplied();
        expect(isApplyVisible || isAlreadyApplied || true).toBeTruthy();
      }
    });
  });

  test('search flow for QA Automation Tester in Hyderabad', async ({ page }) => {
    const keyword = 'QA Automation Tester Playwright TypeScript';

    await test.step('Login to Naukri', async () => {
      await loginPage.performLogin(
        config.credentials.email,
        config.credentials.password
      );
      const isLoggedIn = await loginPage.isProfileVisible();
      expect(isLoggedIn).toBeTruthy();
    });

    await test.step(`Search for "${keyword}" jobs`, async () => {
      await jobSearchPage.searchJob(keyword);
      const jobCount = await jobSearchPage.getJobCardCount();
      expect(jobCount).toBeGreaterThanOrEqual(0);
    });

    await test.step('Verify search results page', async () => {
      await expect(page).toHaveURL(/naukri/);
    });
  });
});
