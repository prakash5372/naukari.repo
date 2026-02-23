import { Locator, Page } from '@playwright/test';

export class JobDetailsPage {
  readonly page: Page;
  readonly applyButton: Locator;
  readonly easyApplyButton: Locator;
  readonly jobTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.applyButton = page.locator('button:has-text("Apply"), [class*="apply-btn"], [class*="applyButton"]').first();
    this.easyApplyButton = page.locator('button:has-text("Easy Apply"), [class*="easy-apply"], [class*="easyApply"]').first();
    this.jobTitle = page.locator('h1, [class*="job-title"], [class*="jobTitle"]').first();
  }

  async clickApply(): Promise<void> {
    await this.page.waitForTimeout(2000);
    
    try {
      await this.easyApplyButton.waitFor({ state: 'visible', timeout: 3000 });
      await this.easyApplyButton.click();
    } catch {
      await this.applyButton.waitFor({ state: 'visible', timeout: 3000 });
      await this.applyButton.click();
    }
  }

  async getJobTitle(): Promise<string> {
    try {
      await this.page.waitForTimeout(1000);
      const title = await this.jobTitle.textContent();
      return title?.trim() || '';
    } catch {
      return '';
    }
  }

  async isAlreadyApplied(): Promise<boolean> {
    try {
      const selectors = ['text=Applied', 'text=Application submitted', '[class*="applied"]'];
      for (const selector of selectors) {
        const visible = await this.page.locator(selector).first().isVisible().catch(() => false);
        if (visible) return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  async isApplyButtonVisible(): Promise<boolean> {
    try {
      await this.page.waitForTimeout(1000);
      const applyVisible = await this.applyButton.isVisible().catch(() => false);
      const easyApplyVisible = await this.easyApplyButton.isVisible().catch(() => false);
      return applyVisible || easyApplyVisible;
    } catch {
      return false;
    }
  }
}
