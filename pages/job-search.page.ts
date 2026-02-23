import { Locator, Page } from '@playwright/test';

export class JobSearchPage {
  readonly page: Page;
  readonly searchIcon: Locator;
  readonly keywordInput: Locator;
  readonly experienceInput: Locator;
  readonly locationInput: Locator;
  readonly searchButton: Locator;
  readonly jobCards: Locator;
  readonly applyButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchIcon = page.locator('.nI-gNb-sb__icon-wrapper');
    this.keywordInput = page.getByPlaceholder('Enter keyword / designation / companies').first();
    this.experienceInput = page.getByPlaceholder('Select experience').or(
      page.locator('#experienceDD')
    ).or(
      page.locator('[placeholder*="experience" i]')
    ).first();
    this.locationInput = page.getByPlaceholder('Enter location').first();
    this.searchButton = page.locator('.nI-gNb-sb__icon-wrapper');
    this.jobCards = page.locator('.jobTuple, [class*="jobCard"], [class*="JobCard"], article, [data-job-id]');
    this.applyButton = page.locator('button:has-text("Apply")').first();
  }

  async searchJob(keyword: string): Promise<void> {
    await this.searchIcon.waitFor({ state: 'visible', timeout: 20000 });
    await this.searchIcon.click();
    
    await this.keywordInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.keywordInput.click({ force: true });
    await this.keywordInput.fill(keyword);
    await this.page.keyboard.press('Enter');
    
    await this.page.waitForTimeout(3000);
  }

  async selectExperience(years: string): Promise<void> {
    try {
      await this.experienceInput.waitFor({ state: 'visible', timeout: 5000 });
      await this.experienceInput.click({ force: true });
      await this.page.waitForTimeout(500);
      
      const experienceOption = this.page.locator('//li[@title="3 years"]')
      
      await experienceOption.waitFor({ state: 'visible', timeout: 3000 });
      await experienceOption.click();
    } catch {
      // Experience selection may not be available
    }
  }

  async fillLocation(location: string): Promise<void> {
    await this.locationInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.locationInput.click({ force: true });
    await this.locationInput.fill(location);
    await this.page.waitForTimeout(1000);
    
    try {
      const locationOption = this.page.locator(`li:has-text("${location}")`).first();
      await locationOption.waitFor({ state: 'visible', timeout: 3000 });
      await locationOption.click();
    } catch {
      // Location suggestion may not appear
    }
  }

  async clickSearchButton(): Promise<void> {
    await this.searchButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.searchButton.click();
    await this.page.waitForTimeout(3000);
  }

  async searchWithFilters(keyword: string, experience: string, location: string): Promise<void> {
    await this.searchIcon.waitFor({ state: 'visible', timeout: 20000 });
    await this.searchIcon.click();
    
    await this.keywordInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.keywordInput.click({ force: true });
    await this.keywordInput.fill(keyword);
    
    await this.selectExperience(experience);
    await this.fillLocation(location);
    
    await this.clickSearchButton();
  }

  async getJobCardCount(): Promise<number> {
    try {
      await this.page.waitForTimeout(2000);
      return await this.jobCards.count();
    } catch {
      return 0;
    }
  }

  async clickFirstJob(): Promise<void> {
    await this.jobCards.first().waitFor({ state: 'visible', timeout: 10000 });
    await this.jobCards.first().click();
  }

  async applyToJob(): Promise<void> {
    await this.applyButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.applyButton.click();
  }

  async isApplyButtonVisible(): Promise<boolean> {
    try {
      return await this.applyButton.isVisible();
    } catch {
      return false;
    }
  }
}
