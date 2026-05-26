import { Page } from '@playwright/test';

export class ArticlesPage {

  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  viewAllArticlesBtn = () =>
    this.webPage.getByRole('button', { name: 'See all articles' });

  selectArticleCategory = (category: string) =>
    this.webPage.getByRole('link', { name: category }).first();

  articleHeadingLocator = (title: string) =>
    this.webPage.getByRole('heading', { name: title });

  async openArticle(category: string, title: string) {

    await this.viewAllArticlesBtn().click();

    await this.selectArticleCategory(category).click();

    await this.articleHeadingLocator(title).click();
  }
}
