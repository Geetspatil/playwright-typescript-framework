import { Locator, Page } from "@playwright/test";


export class LeftNavigationPage{
    readonly page:Page
    readonly pimlink:Locator
    readonly orangeHrmLogo:Locator
    readonly leftNavigationPanel:Locator
    //static orangeHrmLogo: any;


    constructor(page:Page){
        this.page=page
        this.pimlink=page.getByRole('link', {name:'PIM'})
        this.orangeHrmLogo=page.locator("img[alt='client brand banner']")
        this.leftNavigationPanel=page.locator('div.oxd-sidepanel-body')
    }

    async openPimModule(){
        await this.pimlink.click()
    }
}