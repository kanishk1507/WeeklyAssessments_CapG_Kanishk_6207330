import { Page } from '@playwright/test';

export class BlogPage {

  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  blogNavLink = () =>
    this.webPage.getByRole('link', { name: 'Blog' });

  async openBlogPage() {

    const popupPagePromise = this.webPage.waitForEvent('popup');

    await this.blogNavLink().click();

    return await popupPagePromise;
  }
}
