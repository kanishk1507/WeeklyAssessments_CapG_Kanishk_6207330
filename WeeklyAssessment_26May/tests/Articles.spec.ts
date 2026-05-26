import { test } from '@playwright/test';

import { LoginPage } from '../PageObjectModel/LoginPage';
import { ArticlesPage } from '../PageObjectModel/ArticlesPage';
import { NewsletterPage } from '../PageObjectModel/NewsletterPage';

import appData from '../testData/PractoData.json';

test('Kanishk Acharya - Practo Articles Newsletter Subscription Flow', async ({ page }) => {

  const loginHandler = new LoginPage(page);
  const articlesHandler = new ArticlesPage(page);
  const newsletterHandler = new NewsletterPage(page);

  await loginHandler.goto(appData.url);

  await loginHandler.login(
    appData.mobileNumber,
    appData.password
  );

  await articlesHandler.openArticle(
    appData.articleCategory,
    appData.articleTitle
  );

  await newsletterHandler.subscribe(
    appData.email
  );
});
