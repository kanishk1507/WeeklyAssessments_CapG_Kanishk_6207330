import { test } from '@playwright/test';

import { LoginPage } from '../PageObjectModel/LoginPage';
import { BlogPage } from '../PageObjectModel/Blogpage';
import { BlogSubscriptionPage } from '../PageObjectModel/BlogSubscriptionPage';

import appData from '../testData/PractoData.json';

test('Kanishk Acharya - Practo Blog Subscription Flow', async ({ page }) => {

  const loginHandler = new LoginPage(page);
  const blogHandler = new BlogPage(page);

  await loginHandler.goto(appData.url);

  await loginHandler.login(
    appData.mobileNumber,
    appData.password
  );

  const blogPopupPage = await blogHandler.openBlogPage();

  const blogSubscriptionHandler =
    new BlogSubscriptionPage(blogPopupPage);

  await blogSubscriptionHandler.subscribeToBlog(
    appData.blogMonth,
    appData.blogEmail
  );

  await blogSubscriptionHandler.openErrorPage(
    appData.blogErrorUrl
  );
});
