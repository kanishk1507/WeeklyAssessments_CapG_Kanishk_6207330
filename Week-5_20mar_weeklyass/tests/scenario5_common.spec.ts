import { test, expect } from "@playwright/test"
import Register from "../PageObjectModel/register.page"
import Login from "../PageObjectModel/login.page"
import createTicket from "../PageObjectModel/ticket.page"
import ViewTicketPage from "../PageObjectModel/viewticket.page"

const BASE_URL = "http://49.249.28.218:8081/TestServer/Build/Small_CRM"

test('CRM - Register, Login, Create Tickets and View Tickets', async ({ page }) => {
    const crm        = new Register(page)
    const login      = new Login(page)
    const ticket     = new createTicket(page)
    const viewticket = new ViewTicketPage(page)

    await crm.navi(`${BASE_URL}/registration.php`)
    await crm.login()
    await page.waitForLoadState('domcontentloaded')
    await page.screenshot({ path: 'scenario5_01_register.png' })
    await login.navilogin(`${BASE_URL}/login.php`)
    await login.loginUser()
    await page.waitForLoadState('domcontentloaded')
    await page.screenshot({ path: 'scenario5_02_login.png' })

    await ticket.createMultiple(`${BASE_URL}/create-ticket.php`)
    await page.screenshot({ path: 'scenario5_03_tickets_created.png' })

    await viewticket.navi(`${BASE_URL}/view-ticket.php`)
    const ticketCount = await viewticket.viewTickets()
    await viewticket.ss()

    expect(ticketCount).toBeGreaterThan(0)
    console.log(`>>> Verified ${ticketCount} ticket(s) are visible in the table`)
  await page.goto(`${BASE_URL}/logout.php`)
    await page.waitForLoadState('domcontentloaded')
    await page.screenshot({ path: 'scenario5_05_logout.png' })
})