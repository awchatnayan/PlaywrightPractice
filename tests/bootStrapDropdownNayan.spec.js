import {test,expect} from '@playwright/test'

test('Bootstrap dropdown or without select tag dropdown',async ({page})=>{

    await page.goto('https://demoqa.com/select-menu');

    await page.locator("//div[@id='withOptGroup']//div[@class='css-1wy0on6']").click();

//     await page.locator("(//div[@id='react-select-2-option-0-0'])[1]").click();
// await page.waitForTimeout(5000);

//1) Check the count of options from dropdown
// const count = await page.locator("//div[contains(@id,'react-select-2-option')]")
// await expect(count).toHaveCount(6)

//2) Check the count of options from dropdown,take options in the form of array
// const options = await page.$$("//div[contains(@id,'react-select-2-option')]")
// await expect(options.length).toBe(6)


await page.waitForTimeout(5000);

})