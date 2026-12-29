// @ts-nocheck
import{test,expect} from '@playwright/test'

test("auto suggestion drop down", async ({page})=>{

await page.goto('https://www.redbus.com/');

//giving inpute 
await page.locator("//div[@class='inputWrapper___4a01ff']//label[text()='From']").fill("Pune ");
//wait for element to be visible 
await page.waitForSelector("//div[@class='inputWrapper___4a01ff']//label[text()='From']");

const options=await page.$$("//div[contains(@role,'option')]");

for(let option of options){
    console.log(option.textContent());
    let value= await option.textContent();
    if(value.includes('Katraj, Pune, Maharashtra, India')){
        await option.click();
        break;
    }

}

await page.waitForTimeout(5000);

})