import {test,expect} from '@playwright/test'

test('Selecting multiple options', async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
// await page.selectOption('#animals',['Dog','Elephant','Lion'])

//Assertions to be apply on Dropdown
//1) Check the count of options from dropdown
// const options = await page.locator('#animals option')
// await expect(options).toHaveCount(10)

//2) Check the count of options from dropdown,take options in the form of array
const options = await page.$$('#animals option')
await expect(options.length).toBe(10)


await page.waitForTimeout(6000);

})