import { Page } from '@playwright/test';

export class ClinicSoftwarePage {

  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  providersNavDropdown = () =>
    this.webPage.locator(
      '.providers-marketing > .downarrow'
    );

  clinicSoftwareNavLink = () =>
    this.webPage.getByRole('link', {
      name: 'Software for clinics'
    });

  startTrialCTALink = () =>
    this.webPage.getByRole('link', {
      name: 'Start your free trial'
    }).nth(1);

  trialPhoneInputField = () =>
    this.webPage.getByRole('textbox', {
      name: 'Enter your number'
    });

  submitTrialBtn = () =>
    this.webPage.getByRole('button', {
      name: 'Start your free trial'
    });

  async startFreeTrial(phoneNumber: string) {

    await this.providersNavDropdown().click();

    await this.clinicSoftwareNavLink().click();

    await this.startTrialCTALink().click();

    await this.trialPhoneInputField().fill(phoneNumber);

    await this.submitTrialBtn().click();
  }
}
