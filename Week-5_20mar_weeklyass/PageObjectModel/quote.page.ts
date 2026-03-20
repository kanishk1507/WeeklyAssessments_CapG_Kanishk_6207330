import testdata from "../utility/testdata.json"

class QuotePage {
    page: any
    company: any
    service: any
    query: any
    submit: any

    constructor(page) {
        this.page = page
        this.company = page.locator('input[name="company"]')
        this.service = page.locator('input[type="checkbox"]').first()
        this.query = page.locator('textarea')
        this.submit = page.locator('input[type="submit"], button[type="submit"]').first()
    }
    async navi(url: string) {
        await this.page.goto(url)
        await this.page.waitForLoadState('domcontentloaded')
    }
    async requestQuote() {
        await this.query.waitFor({ state: 'visible' })
        await this.company.fill(testdata.quote.company)
        await this.service.check()
        await this.query.fill(testdata.quote.query)
        await this.submit.click()
        await this.page.waitForLoadState('domcontentloaded')
    }
    async ss() {
        await this.page.screenshot({ path: 'scenario2_quote.png' })
    }
}
export default QuotePage