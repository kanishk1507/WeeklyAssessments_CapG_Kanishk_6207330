import data from "../utility/register.json"

class ProfilePage {
    page: any
    name: any
    contact: any
    company: any
    address: any
    submit: any

    constructor(page) {
        this.page = page
        this.name    = page.locator('input[name="name"]')
        this.contact = page.locator('input[name="contact"]')
        this.company = page.locator('input[name="company"]')
        this.address = page.locator('textarea[name="address"]')
        this.submit  = page.locator('input[type="submit"], button[type="submit"]').first()
    }

    async navi(url: string) {
        await this.page.goto(url)
        await this.page.waitForLoadState('domcontentloaded')
    }

    async updateProfile() {
        await this.name.waitFor({ state: 'visible' })
        await this.name.clear()
        await this.name.fill(data.name)

        await this.contact.clear()
        await this.contact.fill(data.contact)

        await this.company.clear()
        await this.company.fill('Capgemini')

        await this.address.clear()
        await this.address.fill('123 Main Street, Bangalore, India')

        await this.submit.click()
        await this.page.waitForLoadState('domcontentloaded')
    }

    async ss() {
        await this.page.screenshot({ path: 'scenario4_profile.png' })
    }
}

export default ProfilePage