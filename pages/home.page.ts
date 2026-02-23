import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly jobCards: Locator;
  readonly locationFilter: Locator;
  readonly experienceFilter: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('input[placeholder*="Search"]').or(
      page.locator('#qsb-keyword-sugg')
    ).or(
      page.locator('.nI-gNb-sb__input')
    );
    this.searchButton = page.locator('button[type="submit"]').or(
      page.getByRole('button', { name: /search/i })
    );
    this.jobCards = page.locator('.jobTuple').or(
      page.locator('[class*="job-card"]')
    ).or(
      page.locator('article')
    );
    this.locationFilter = page.locator('[data-filter="location"]');
    this.experienceFilter = page.locator('[data-filter="experience"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/');
  }

  async searchJob(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async getJobCount(): Promise<number> {
    await this.jobCards.first().waitFor({ state: 'visible', timeout: 15000 });
    return await this.jobCards.count();
  }

  async clickFirstJob(): Promise<void> {
    await this.jobCards.first().click();
  }
}
