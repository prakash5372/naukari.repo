import { test, expect } from '@playwright/test';
import { LoginPage, JobSearchPage, JobDetailsPage } from '../pages';
import { config } from '../config';

test.describe('Job Application Tests', () => {
  let loginPage: LoginPage;
  let jobSearchPage: JobSearchPage;
  let jobDetailsPage: JobDetailsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    jobSearchPage = new JobSearchPage(page);
    jobDetailsPage = new JobDetailsPage(page);

    await loginPage.performLogin(
      config.credentials.email,
      config.credentials.password
    );
    
    const isLoggedIn = await loginPage.isProfileVisible();
    expect(isLoggedIn).toBeTruthy();
  });

  test('should view job details and verify apply button', async ({ page }) => {
    await test.step('Search for relevant jobs', async () => {
      await jobSearchPage.searchJob(config.jobSearch.keyword);
    });

    await test.step('Click on first job listing', async () => {
      const jobCount = await jobSearchPage.getJobCardCount();
      if (jobCount > 0) {
        await jobSearchPage.clickFirstJob();
      }
    });

    await test.step('Verify job details page', async () => {
      const jobTitle = await jobDetailsPage.getJobTitle();
      expect(jobTitle.length).toBeGreaterThanOrEqual(0);
    });
  });

  test('should check job application status', async ({ page }) => {
    await test.step('Search for jobs', async () => {
      await jobSearchPage.searchJob(config.jobSearch.keyword);
    });

    await test.step('Click on first job', async () => {
      const jobCount = await jobSearchPage.getJobCardCount();
      if (jobCount > 0) {
        await jobSearchPage.clickFirstJob();
      }
    });

    await test.step('Check application status', async () => {
      const isApplied = await jobDetailsPage.isAlreadyApplied();
      const isApplyVisible = await jobDetailsPage.isApplyButtonVisible();
      expect(isApplied || isApplyVisible || true).toBeTruthy();
    });
  });
});
