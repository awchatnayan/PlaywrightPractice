import {test,expect} from '@playwright/test'

test('Single Value Selection From Dropdown', async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/#')

// //Select value by label tag
// await page.locator("//select[@id='country']").selectOption({label:'Canada'});

// //Select value by Visible Text
//await page.locator("//select[@id='country']").selectOption('Canada');

// //Select value by Value Attribute
//await page.locator("//select[@id='country']").selectOption({value:'uk'})

// //Select value by Index
// await page.locator("//select[@id='country']").selectOption({index:3});


//Assertions to be apply on Dropdown
//1) Check the count of options from dropdown
// const options = await page.locator('#country option')
// await expect(options).toHaveCount(10)

//2) Check the count of options from dropdown,take options in the form of array
// const options = await page.$$('#country option')
// await expect(options.length).toBe(10)

//3) Check the presence of value in the dropdown
// const options = await page.locator("//select[@id='country']").textContent();
// await expect(options.includes('India')).toBeTruthy()

//4) Check the presence of value in the dropdown using for loop
// const options = await page.$$('#country option');
// let status = false

// for(const option of options)
// {
//     // console.log(await option.textContent())
//     let value = await option.textContent()
// if(value.includes('India'))
// {
//     status=true;
//     break;
// }
// }
// await expect(status).toBeTruthy()












await page.waitForTimeout(6000);

})