import { Page } from '@playwright/test';

export class LoginPage {
  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  loginSignupBtn = () =>
    this.webPage.getByRole('link', { name: 'Login / Signup' });

  mobileInputField = () =>
    this.webPage.getByRole('textbox', { name: 'Mobile Number / Email ID' });

  passwordInputField = () =>
    this.webPage.getByRole('textbox', { name: 'Password' });

  submitLoginBtn = () =>
    this.webPage.getByRole('button', { name: 'Login' });

  async goto(url: string) {
    await this.webPage.goto(url);
  }

  async login(mobile: string, password: string) {
    await this.loginSignupBtn().click();
    await this.mobileInputField().fill(mobile);
    await this.passwordInputField().fill(password);
    await this.submitLoginBtn().click();
  }
}
