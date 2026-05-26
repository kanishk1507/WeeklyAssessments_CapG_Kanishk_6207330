import { test } from '@playwright/test';

import { LoginPage } from '../PageObjectModel/LoginPage';
import { AppointmentsPage } from '../PageObjectModel/AppointmentsPage';
import { ClinicSoftwarePage } from '../PageObjectModel/ClinicSoftwarePage';

import appData from '../testData/PractoData.json';

test('Kanishk Acharya - Practo Clinic Software Free Trial Flow', async ({ page }) => {

  const loginHandler = new LoginPage(page);

  const appointmentsHandler =
    new AppointmentsPage(page);

  const clinicSoftwareHandler =
    new ClinicSoftwarePage(page);

  await loginHandler.goto(appData.url);

  await loginHandler.login(
    appData.mobileNumber,
    appData.password
  );

  await appointmentsHandler.openAppointments();

  await clinicSoftwareHandler.startFreeTrial(
    appData.trialPhoneNumber
  );
});
