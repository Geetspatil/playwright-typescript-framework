import { Locator, Page } from "@playwright/test";


export class LoginPage{
    readonly page:Page
    readonly userNameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly invalidCredentialsErrorPopup:Locator

    constructor(page:Page){
        this.page=page;
        this.userNameInput=page.locator('//*[@name="username"]')
        this.passwordInput=page.locator('//*[@name="password"]')
        this.loginButton=page.locator("//button[text()=' Login ']")
        this.invalidCredentialsErrorPopup=page.getByRole('alert')
    }
//to open URL into browser

    async gotoOrangeHrm(){
        await this.page.goto(`${process.env.BASE_URL}/web/index.php/auth/login`);
    }
//to login into orangeHRM application

    async loginOrangeHrm(userName:string, passWord:string){
        await this.userNameInput.fill(userName)
        await this.passwordInput.fill(passWord)
        await this.loginButton.click()

    }


}