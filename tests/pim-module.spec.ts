import{test, expect} from '../fixtures/hooks-fixture'
import pimData from '../data/pim-module-data.json'

test ('verify that new employee successfully created under PIM module',{
    tag:['@UI','@UAT'],
    annotation:{
        type:'test case link',
        description:''
    }
},
    async ({gotoUrl,leftNavigationPage,pimPage})=>{
        await test.step("open pim module",async()=>{
        await leftNavigationPage.openPimModule()    
        })

        await test.step('add employee in PIM module', async ()=>{
        await pimPage.addEmployee(pimData.first_name,pimData.middle_name,pimData.last_name)
        await expect(pimPage.newEmployeeNameHeading).toHaveText(`${pimData.first_name} ${pimData.last_name}`)    
        })

//await leftNavigationPage.openPimModule()
//await pimPage.addEmployee(pimData.first_name,pimData.middle_name,pimData.last_name)
//await expect(pimPage.newEmployeeNameHeading).toHaveText(`${pimData.first_name} ${pimData.last_name}`)
})

