import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { config } from '../config';

test.describe('Naukri Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await test.step('Navigate to Naukri homepage', async () => {
      await loginPage.navigate();
      await expect(page).toHaveURL(/naukri/);
    });

    await test.step('Click on login link', async () => {
      await loginPage.clickLoginLink();
      await expect(loginPage.emailInput).toBeVisible({ timeout: 15000 });
    });

    await test.step('Enter email and password', async () => {
      await loginPage.enterCredentials(
        config.credentials.email,
        config.credentials.password
      );
    });

    await test.step('Click login button and wait for redirect', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify login successful', async () => {
      const isLoggedIn = await loginPage.isProfileVisible();
      expect(isLoggedIn).toBeTruthy();
    });
  });
});
