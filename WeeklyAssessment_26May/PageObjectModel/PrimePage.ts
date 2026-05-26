import { Page } from '@playwright/test';

export class PrimePage {

  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  providersNavDropdown = () =>
    this.webPage.locator('.providers-marketing > .downarrow');

  practoPrimeNavLink = () =>
    this.webPage.getByRole('link', { name: 'Practo Prime' });

  getFreeDemoCTA = () =>
    this.webPage.getByText('Get free demo').nth(1);

  async openPractoPrime() {
    await this.providersNavDropdown().click();
    await this.practoPrimeNavLink().click();
    await this.getFreeDemoCTA().click();
  }
}
