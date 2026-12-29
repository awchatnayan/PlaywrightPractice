// @ts-nocheck
import{test,expect} from '@playwright/test'


test("Date picker with drop down", async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

const startdate= new Date('2027-08-28');
const enddate= new Date('2027-08-28');
const days=Math.round((enddate - startdate) / (1000 * 60 * 60 * 24)); 

await page.locator('#start-date').click();
await page.locator('#start-date').fill("2027-08-28");
await page.locator('#end-date').click();
await page.locator('#end-date').fill("2027-08-28");
await page.locator("//button[@class='submit-btn']").click();

//capturing the text 
await expect(page.locator('#result')).toHaveText(`You selected a range of ${days} days.`)

await page.waitForTimeout(5000);

})