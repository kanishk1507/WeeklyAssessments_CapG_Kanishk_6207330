import { Page } from '@playwright/test';

export class AppointmentsPage {

  webPage: Page;

  constructor(page: Page) {
    this.webPage = page;
  }

  userProfileDropdown = () =>
    this.webPage.locator(
      '.nav-items.u-d-trigger.dropdown-toggle.push-droparrow > .up-triangle > .downarrow'
    );

  appointmentsNavLink = () =>
    this.webPage.getByRole('link', {
      name: 'My Appointments'
    });

  async openAppointments() {

    await this.userProfileDropdown().click();

    await this.appointmentsNavLink().click();
  }
}
