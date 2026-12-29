import{test,expect} from '@playwright/test'


test("Date picker with drop down", async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

const date="20";
const month="Aug";
const year="2027";


await page.locator('#txtDate').click();
await page.locator('.ui-datepicker-month').selectOption(month);
await page.locator('.ui-datepicker-year').selectOption(year);
await page.locator("//a[@class='ui-state-default' and text()='"+ date +"']").click();

await page.waitForTimeout(5000);

})