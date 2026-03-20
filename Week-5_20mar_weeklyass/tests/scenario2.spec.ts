import { test } from "@playwright/test"
import Register from "../PageObjectModel/register.page"
import Login from "../PageObjectModel/login.page"
import QuotePage from "../PageObjectModel/quote.page"

const BASE_URL = "http://49.249.28.218:8081/TestServer/Build/Small_CRM"

test('crm - register, login, request a quote and logout', async ({ page }) => {
    const crm = new Register(page)
    const login = new Login(page)
    const quote = new QuotePage(page)
    await crm.navi(`${BASE_URL}/registration.php`)
    await crm.login()
    await crm.ss()
    await login.navilogin(`${BASE_URL}/login.php`)
    await login.loginUser()
    await quote.navi(`${BASE_URL}/get-quote.php`)
    await quote.requestQuote()
    await quote.ss()
    await page.goto(`${BASE_URL}/logout.php`)
    await page.waitForLoadState('domcontentloaded')
    await page.screenshot({ path: 'scenario2_logout.png' })
})