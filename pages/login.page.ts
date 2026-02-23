import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.locator('a#login_Layer');
    this.emailInput = page.locator('input[placeholder*="Email"]').or(
      page.locator('#usernameField')
    );
    this.passwordInput = page.locator('input[type="password"]').or(
      page.locator('#passwordField')
    );
    this.loginButton = page.locator('button:has-text("Login")').first();
  }

  async navigate(): Promise<void> {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickLoginLink(): Promise<void> {
    await this.loginLink.waitFor({ state: 'visible', timeout: 20000 });
    await this.loginLink.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2000);
  }

  async enterCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.emailInput.fill(email);
    
    await this.passwordInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.passwordInput.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(3000);
  }

  async performLogin(email: string, password: string): Promise<void> {
    await this.navigate();
    await this.clickLoginLink();
    await this.enterCredentials(email, password);
    await this.clickLoginButton();
  }

  async isProfileVisible(): Promise<boolean> {
    try {
      await this.page.waitForTimeout(2000);
      const profileElement = this.page.locator('.nI-gNb-nav__item').or(
        this.page.locator('.view-profile-wrapper')
      ).or(
        this.page.locator('[data-nle="1"]').first()
      );
      await profileElement.first().waitFor({ state: 'visible', timeout: 25000 });
      return true;
    } catch {
      const url = this.page.url();
      return url.includes('naukri.com') && !url.includes('login');
    }
  }
}
