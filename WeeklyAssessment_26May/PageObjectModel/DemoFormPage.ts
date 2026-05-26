import { Page } from '@playwright/test';

export class DemoFormPage {

  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  doctorTypeCombobox = () =>
    this.webPage.getByRole('combobox');

  doctorNameInputField = () =>
    this.webPage.getByRole('textbox', { name: 'Dr.' });

  contactPhoneField = () =>
    this.webPage.getByRole('textbox', { name: '-' });

  selectCityBtn = () =>
    this.webPage.getByRole('button', { name: 'Select your city ' });

  cityDropdownOption = (city: string) =>
    this.webPage.getByText(city);

  freeDemoSubmitBtn = () =>
    this.webPage.getByRole('button', { name: 'Get Free Demo' });

  async fillDemoForm(
    doctorType: string,
    doctorName: string,
    phone: string,
    city: string
  ) {

    await this.doctorTypeCombobox().selectOption(doctorType);

    await this.doctorNameInputField().fill(doctorName);

    await this.contactPhoneField().fill(phone);

    await this.selectCityBtn().click();

    await this.cityDropdownOption(city).click();

    await this.freeDemoSubmitBtn().click();
  }
}
