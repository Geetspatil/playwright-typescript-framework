import { Locator, Page } from "@playwright/test";


export class DashboardPage{

    readonly page:Page
    readonly dashboardTitleTest:Locator

    constructor(page:Page){
        this.page=page
        this.dashboardTitleTest=page.getByRole('heading',{name:'Dashboard'})
    }
}