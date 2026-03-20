import ticketdetails from "../utility/ticket.json"

class createTicket {
    page: any
    subject: any
    tasktype: any
    priority: any
    description: any
    send: any
    constructor(page) {
        this.page = page;
        this.subject = page.locator('#subject');
        this.tasktype = page.locator('[name="tasktype"]')
        this.priority = page.locator('[name="priority"]')
        this.description = page.locator('//textarea[@name="description"]')
        this.send = page.locator('[value="Send"]')
    }
    async navi(url: string) {
        await this.page.goto(url);
        await this.page.waitForLoadState('domcontentloaded')
    }
    async createOne(ticket: { subject: string; tasktype: string; prioritytype: string; description: string }, url: string) {
        await this.navi(url)

        await this.page.waitForFunction(() => {
            const sel = document.querySelector('[name="tasktype"]') as HTMLSelectElement
            return sel && sel.options.length > 1
        })
        await this.subject.fill(ticket.subject)                          
        await this.tasktype.selectOption({ index: 1 })                   
        await this.priority.selectOption({ index: 1 })                   
        await this.description.fill(ticket.description)                  
        await this.send.click()
        await this.page.waitForLoadState('domcontentloaded')
    }
    async createMultiple(url: string) {
        for (const ticket of ticketdetails) {                            
            await this.createOne(ticket, url)
        }
    }
}
export default createTicket