class ViewTicketPage {
    page: any
    ticketRows: any
    ticketTable: any

    constructor(page) {
        this.page        = page
        this.ticketTable = page.locator('table')
        this.ticketRows  = page.locator('table tbody tr')
    }

    async navi(url: string) {
        await this.page.goto(url)
        await this.page.waitForLoadState('domcontentloaded')
    }

    async viewTickets() {
        
        await this.ticketTable.waitFor({ state: 'visible' })
        const count = await this.ticketRows.count()
        console.log(`>>> Total tickets found: ${count}`)

        return count
    }
    async ss() {
        await this.page.screenshot({ path: 'scenario5_view_tickets.png' })
    }
}

export default ViewTicketPage