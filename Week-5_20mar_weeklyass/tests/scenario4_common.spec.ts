import { test, expect } from "@playwright/test"
import Register from "../PageObjectModel/register.page"
import Login from "../PageObjectModel/login.page"
import ProfilePage from "../PageObjectModel/profile.page"

const BASE_URL = "http://49.249.28.218:8081/TestServer/Build/Small_CRM"

test('CRM - Register, Login and Update Profile', async ({ page }) => {
    const crm     = new Register(page)
    const login   = new Login(page)
    const profile = new ProfilePage(page)

    await crm.navi(`${BASE_URL}/registration.php`)
    await crm.login()
    await page.waitForLoadState('domcontentloaded')
    await page.screenshot({ path: 'scenario4_01_register.png' })
    await login.navilogin(`${BASE_URL}/login.php`)
    await login.loginUser()
    await page.waitForLoadState('domcontentloaded')
    await page.screenshot({ path: 'scenario4_02_login.png' })
    await profile.navi(`${BASE_URL}/profile.php`)
    await profile.updateProfile()
    await profile.ss()
    await expect(page).toHaveURL(/profile\.php/)
    await page.screenshot({ path: 'scenario4_04_profile_updated.png' })

    await page.goto(`${BASE_URL}/logout.php`)
    await page.waitForLoadState('domcontentloaded')
    await page.screenshot({ path: 'scenario4_05_logout.png' })
})