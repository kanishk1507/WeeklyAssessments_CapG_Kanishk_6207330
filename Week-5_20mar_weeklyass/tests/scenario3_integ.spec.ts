import { test, expect } from "@playwright/test"
import Register from "../PageObjectModel/register.page"
import Login from "../PageObjectModel/login.page"
import QuotePage from "../PageObjectModel/quote.page"
import createTicket from "../PageObjectModel/ticket.page"

const BASE_URL = "http://49.249.28.218:8081/TestServer/Build/Small_CRM"

test('Full Integration', async ({ page }) => {

    const crm      = new Register(page)
    const login    = new Login(page)
    const quote    = new QuotePage(page)
    const ticket   = new createTicket(page)

    await crm.navi(`${BASE_URL}/registration.php`)
    await crm.login()
    await page.waitForLoadState('domcontentloaded')
    await login.navilogin(`${BASE_URL}/login.php`)
    await login.loginUser()
    await page.waitForLoadState('domcontentloaded')
    await quote.navi(`${BASE_URL}/get-quote.php`)
    await quote.requestQuote()
    
    await ticket.createMultiple(`${BASE_URL}/create-ticket.php`)
    await page.goto(`${BASE_URL}/view-ticket.php`)
    await page.waitForLoadState('domcontentloaded')
    await page.goto(`${BASE_URL}/profile.php`)
    await page.waitForLoadState('domcontentloaded')
    await page.locator('.fa-cog, [class*="cog"], .glyphicon-cog, a[data-toggle="dropdown"]').last().click()
    await page.waitForTimeout(500)
    await page.locator('a[href="logout.php"]').click({ force: true })
    await page.waitForLoadState('domcontentloaded')

    await expect(page).toHaveURL(/index\.php/)
    await page.screenshot({ path: 'scenario3.png' })
})