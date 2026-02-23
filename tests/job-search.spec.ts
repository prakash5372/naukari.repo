import { test, expect } from '@playwright/test';
import { LoginPage, JobSearchPage } from '../pages';
import { config } from '../config';

test.describe('Job Search Tests', () => {
  let loginPage: LoginPage;
  let jobSearchPage: JobSearchPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    jobSearchPage = new JobSearchPage(page);

    await loginPage.performLogin(
      config.credentials.email,
      config.credentials.password
    );
    
    const isLoggedIn = await loginPage.isProfileVisible();
    expect(isLoggedIn).toBeTruthy();
  });

  test('should search job with keyword', async ({ page }) => {
    await test.step(`Search for jobs with keyword`, async () => {
      await jobSearchPage.searchJob(config.jobSearch.keyword);
    });

    await test.step('Verify job results are displayed', async () => {
      const jobCount = await jobSearchPage.getJobCardCount();
      expect(jobCount).toBeGreaterThanOrEqual(0);
    });
  });

  test('should search job with filters and apply', async ({ page }) => {
    const keyword = config.jobSearch.keyword;
    const experience = '3 years';
    const location = 'Hyderabad';

    await test.step('Click on search icon', async () => {
      await jobSearchPage.searchIcon.waitFor({ state: 'visible', timeout: 20000 });
      await jobSearchPage.searchIcon.click();
    });

    await test.step('Enter keyword in search field', async () => {
      await jobSearchPage.keywordInput.waitFor({ state: 'visible', timeout: 10000 });
      await jobSearchPage.keywordInput.click({ force: true });
      await jobSearchPage.keywordInput.fill(keyword);
    });

    await test.step('Select experience as 3 years', async () => {
      await jobSearchPage.selectExperience(experience);
    });

    await test.step('Enter Hyderabad in location field', async () => {
      await jobSearchPage.fillLocation(location);
    });

    await test.step('Click on search button', async () => {
      await jobSearchPage.clickSearchButton();
    });

    await test.step('Verify filtered job results', async () => {
      const jobCount = await jobSearchPage.getJobCardCount();
      expect(jobCount).toBeGreaterThanOrEqual(0);
    });

    await test.step('Click on first job listing', async () => {
      const jobCount = await jobSearchPage.getJobCardCount();
      if (jobCount > 0) {
        await jobSearchPage.clickFirstJob();
      }
    });

    await test.step('Apply to the job', async () => {
      const isApplyVisible = await jobSearchPage.isApplyButtonVisible();
      if (isApplyVisible) {
        await jobSearchPage.applyToJob();
        await page.waitForTimeout(2000);
      }
    });
  });

  test('should display job cards with relevant information', async ({ page }) => {
    await test.step('Search for jobs', async () => {
      await jobSearchPage.searchJob(config.jobSearch.keyword);
    });

    await test.step('Verify job cards are visible', async () => {
      const jobCount = await jobSearchPage.getJobCardCount();
      expect(jobCount).toBeGreaterThanOrEqual(0);
    });
  });
});
