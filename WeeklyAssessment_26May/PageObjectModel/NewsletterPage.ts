import { Page } from '@playwright/test';

export class NewsletterPage {

  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  emailInputField = () =>
    this.webPage.getByRole('textbox', { name: 'Your Email Address' });

  submitSubscribeBtn = () =>
    this.webPage.getByRole('button').filter({ hasText: /^$/ });

  async subscribe(email: string) {

    await this.emailInputField().fill(email);

    await this.submitSubscribeBtn().click();
  }
}
