//import{test} from '../fixtures/pom-fixture'
//import CommonUtils from '../utils/common-util'
import {test} from '../fixtures/hooks-fixture'
//import CommonUtils from '../utils/common-util';
import { expect } from '@playwright/test';


//test.beforeEach('before each hook', async({loginPage})=>{
    //await loginPage.gotoOrangeHrm()
//})

//test.afterEach('after each hook', async({userPage})=>{
    //await userPage.logout()

//})


test('test temp', async({page, gotoUrl, loginPage,commonUtils})=>{
    //console.log(process.env.BASE_URL)
    //console.log(process.env.USER_NAME)
    //console.log(process.env.PASSWORD)

    //const CommonUtilsObj =new CommonUtils()
    //const encreptedUserName=CommonUtilsObj.encryptData('Admin')
    //const encreptedPassword=CommonUtilsObj.encryptData('admin123')
    
    //const decreptedUserName=commonUtils.decryptData(process.env.USER_NAME!)
    //const decreptedPassword=commonUtils.decryptData(process.env.PASSWORD!)


    //await loginPage.gotoOrangeHrm();
    //await loginPage.loginOrangeHrm('Admin', 'admin123')
    console.log(await page.title())
    
    //await loginPage.loginOrangeHrm(decreptedUserName,decreptedPassword)
})

test ('temp test 2',async ({page,gotoUrl,loginPage})=>{
    //await loginPage.gotoOrangeHrm()
    await expect (page).toHaveTitle('OrangeHRM')
})

test ('temp test 3',async ({page,gotoUrl,logout,loginPage})=>{
    //await loginPage.gotoOrangeHrm()
    await expect (page).toHaveTitle('OrangeHRM')
})