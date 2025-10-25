import {test} from '../fixtures/common-fixtures'
import{expect} from '@playwright/test'
 
test('global setup for auto login', async ({page, loginPage,dashboardPage, commonUtils})=>{
    const decreptedUserName =commonUtils.decryptData(process.env.USER_NAME!)
    const decreptedPassword =commonUtils.decryptData(process.env.PASSWORD!)
 
   await loginPage.gotoOrangeHrm()
   await page.waitForTimeout(20000)
   await loginPage.loginOrangeHrm(decreptedUserName,decreptedPassword)
   await page.waitForURL(process.env.BASE_URL+'/web/index.php/dashboard/index')
   await expect(dashboardPage.dashboardTitleTest).toHaveText('Dashboard')
   await page.context().storageState({
    path:'./playwright/.auth/auth.json'
   })
})