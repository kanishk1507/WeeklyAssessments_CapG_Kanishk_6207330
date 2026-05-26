import { Page } from '@playwright/test';

export class BlogSubscriptionPage {

  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  archiveMonthLink = (month: string) =>
    this.webPage.getByRole('link', { name: month });

  blogEmailInputField = () =>
    this.webPage.getByRole('textbox', {
      name: 'abc@xyz.com abc@xyz.com'
    });

  blogSubscribeBtn = () =>
    this.webPage.getByRole('button', {
      name: 'Subscribe Now'
    }).first();

  async subscribeToBlog(
    month: string,
    email: string
  ) {

    await this.archiveMonthLink(month).click();

    await this.blogEmailInputField().fill(email);

    await this.blogSubscribeBtn().click();
  }

  async openErrorPage(errorUrl: string) {

    await this.webPage.goto(errorUrl);
  }
}
