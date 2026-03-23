import { test } from "@playwright/test"
import Register from "../PageObjectModel/register.page.ts"
import createTicket from "../PageObjectModel/ticket.page.ts"
import Login from "../PageObjectModel/login.page.ts"

const BASE_URL = "http://49.249.28.218:8081/TestServer/Build/Small_CRM"

test('create multiple tickets', async ({ page }) => {
    const crm = new Register(page)
    const login = new Login(page)
    const ticket = new createTicket(page)
    await crm.navi(`${BASE_URL}/registration.php`)
    await crm.login()
    await crm.ss()
    await login.navilogin(`${BASE_URL}/login.php`)
    await login.loginUser()
    await ticket.createMultiple(`${BASE_URL}/create-ticket.php`)

    await page.screenshot({ path: 'scenario1.png' })
})