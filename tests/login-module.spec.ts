import {test, expect} from '../fixtures/hooks-fixture'
import loginModuleData from '../data/login-module-data.json'
import { LeftNavigationPage } from '../pages/LeftNavigationPage'

test.use({storageState:{
    cookies:[],
    origins:[]
}})

test('login verify that the user cannot log in with an invalid password',{
    tag:['@UI', '@UAT'],
    annotation:{
        type:'test case link',
        description:''
    }
}, async ({gotoUrl, loginPage, commonUtils})=>{
    const username=commonUtils.decryptData(process.env.USER_NAME!)

await loginPage.loginOrangeHrm(username, loginModuleData.wrong_password)
await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text)
await expect(loginPage.userNameInput).toBeVisible()

})

test.describe('invalid login test',{
    tag:'@invalidlogin',
    annotation:{
        type:'story link',
        description:''
    }
}, ()=>{

test('login verify that the user cannot log in with an invalid username',{
    tag:['@UI','@UAT'],
    annotation:{
        type:'test case link',
        description:''
    }
}, async ({gotoUrl, loginPage, commonUtils})=>{
    const password=commonUtils.decryptData(process.env.PASSWORD!)

await loginPage.loginOrangeHrm(loginModuleData.wrong_username, password)
await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text)
await expect(loginPage.userNameInput).toBeVisible()
})
test('login verify that the user cannot log in with an invalid username and password',{
    tag:['@UI','@DEV'],
    annotation:{
        type:'test case link',
        description:''
    }
}, async ({gotoUrl, loginPage, commonUtils})=>{
    //const password=commonUtils.decryptData(process.env.PASSWORD!)

await loginPage.loginOrangeHrm(loginModuleData.wrong_username, loginModuleData.wrong_password)
await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text)
await expect(loginPage.userNameInput).toBeVisible()
})

})
test ('verify user can login with valid username and password', {
tag:['@visual',"@UAT"],
annotation:{
    type:'test case link',
    description:''
}
},async({gotoUrl, loginPage, commonUtils,leftNavigationPage})=>{
    const username=commonUtils.decryptData(process.env.USER_NAME!)
    const password=commonUtils.decryptData(process.env.PASSWORD!)
    await loginPage.loginOrangeHrm(username,password)
    await expect(leftNavigationPage.orangeHrmLogo).toHaveScreenshot('OrangeHrmBrandLogo.png')
    await expect (leftNavigationPage.leftNavigationPanel).toHaveScreenshot('LeftNavPanel.png')

})

