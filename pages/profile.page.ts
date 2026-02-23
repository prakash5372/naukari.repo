import { Locator, Page } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly profileDropdown: Locator;
  readonly viewProfileLink: Locator;
  readonly profileName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileDropdown = page.locator('.nI-gNb-nav__item, .view-profile-wrapper, [data-nle="1"], [class*="user-avatar"], [class*="profile-dropdown"], .view-profile-button, img[class*="avatar"], [class*="user-profile"]').first();
    this.viewProfileLink = page.locator('a:has-text("View Profile"), a:has-text("View profile"), a[href*="mypage"], .view-profile-link').first();
    this.profileName = page.locator('.user-name, [class*="user-name"], h1').first();
  }

  async openProfileDropdown(): Promise<boolean> {
    await this.page.waitForTimeout(3000);
    try {
      await this.profileDropdown.waitFor({ state: 'visible', timeout: 5000 });
      await this.profileDropdown.hover();
      await this.profileDropdown.click();
      await this.page.waitForTimeout(1000);
      return true;
    } catch {
      return false;
    }
  }

  async navigateToProfile(): Promise<boolean> {
    const dropdownOpened = await this.openProfileDropdown();
    if (!dropdownOpened) return false;
    
    try {
      await this.viewProfileLink.waitFor({ state: 'visible', timeout: 3000 });
      await this.viewProfileLink.click();
      return true;
    } catch {
      return false;
    }
  }

  async getProfileName(): Promise<string> {
    const name = await this.profileName.textContent();
    return name?.trim() || '';
  }
}
