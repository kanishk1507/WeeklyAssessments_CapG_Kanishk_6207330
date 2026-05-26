import { Page } from '@playwright/test';

export class ConsultationPage {
  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  videoConsultationLabel = () =>
    this.webPage.getByLabel('Instant Video Consultation');

  consultNowCTABtn = () =>
    this.webPage.getByRole('link', { name: 'Consult now ' }).nth(1);

  continueActionBtn = () =>
    this.webPage.getByRole('button', { name: 'Continue' });

  async bookConsultation() {
    await this.videoConsultationLabel().click();
    await this.consultNowCTABtn().click();
    await this.continueActionBtn().click();
  }
}
