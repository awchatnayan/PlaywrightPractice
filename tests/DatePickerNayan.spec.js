import { test, expect } from '@playwright/test'

// test('DatePicker1', async ({ page }) => {
//     await page.goto('https://testautomationpractice.blogspot.com/')

//     const year = '2027';
//     const month = 'January';
//     const date = '14';

//     await page.locator("//input[@id='datepicker']").click();

//     while (true) {
//         const currentMonth = await page.locator("//span[@class='ui-datepicker-month']").textContent();
//         const currentYear = await page.locator("//span[@class='ui-datepicker-year']").textContent();

//         if (currentMonth == month && currentYear == year) {
//             break;
//         }
//         else {
//             await page.locator("//a[@data-event='click' and @title='Next']").click();
//         }
//     }
//     const currentDate = await page.$$("//td[@data-handler='selectDay']")

//     for (const dt of currentDate) {
//         if (await dt.textContent() == date) {
//             dt.click();
//             break;
//         }
//     }


//     await page.waitForTimeout(5000)
// })

//-------------------------------------------------------------------------------------------------------

// test('Date Picker2', async ({ page }) => {

//     await page.goto('https://testautomationpractice.blogspot.com/')

//     const year = '2027';
//     const month = 'Jan';
//     const date = '14';

//     await page.locator("//input[@id='txtDate']").click();

//     await page.locator("//select[@class='ui-datepicker-month']").selectOption({ label: month });
//     await page.locator("//select[@class='ui-datepicker-year']").selectOption({ label: year });
//     await page.locator("//a[@class='ui-state-default' and text()='" + date + "']").click();
//     await page.waitForTimeout(5000)
// })

//-------------------------------------------------------------------------------------------------------

test('Date Picker3', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const year = '2027';
    const month = 'Jan';
    const date = '14';

    await page.locator('#start-date').click();
await page.locator('#start-date').fill("2027-08-28");
await page.locator('#end-date').click();
await page.locator('#end-date').fill("2027-08-28");
await page.locator("//button[@class='submit-btn']").click();

    
    await page.waitForTimeout(5000)
})