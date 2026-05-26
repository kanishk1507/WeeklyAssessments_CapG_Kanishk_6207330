import { test } from '@playwright/test';

import { LoginPage } from '../PageObjectModel/LoginPage';
import { PrimePage } from '../PageObjectModel/PrimePage';
import { DemoFormPage } from '../PageObjectModel/DemoFormPage';

import appData from '../testData/PractoData.json';

test('Kanishk Acharya - Practo Prime Free Demo Flow', async ({ page }) => {

  const loginHandler = new LoginPage(page);
  const primeHandler = new PrimePage(page);
  const demoFormHandler = new DemoFormPage(page);

  await loginHandler.goto(appData.url);

  await loginHandler.login(
    appData.mobileNumber,
    appData.password
  );

  await primeHandler.openPractoPrime();

  await demoFormHandler.fillDemoForm(
    appData.doctorType,
    appData.doctorName,
    appData.phoneNumber,
    appData.city
  );
});
