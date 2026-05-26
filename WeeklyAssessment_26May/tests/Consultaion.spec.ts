import { test } from '@playwright/test';
import { LoginPage } from '../PageObjectModel/LoginPage';
import { ConsultationPage } from '../PageObjectModel/ConsultationPage';
import appData from '../testData/PractoData.json';

test('Kanishk Acharya - Practo Instant Consultation Booking', async ({ page }) => {

  const loginHandler = new LoginPage(page);
  const consultationHandler = new ConsultationPage(page);

  await loginHandler.goto(appData.url);

  await loginHandler.login(
    appData.mobileNumber,
    appData.password
  );

  await consultationHandler.bookConsultation();
});
