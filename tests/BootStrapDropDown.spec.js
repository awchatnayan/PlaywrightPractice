import{test,expect} from '@playwright/test'

//here we have cover both bootstep and hidden drop down 

test("boot strap drop down",async ({page})=>{
 await page.goto('https://demoqa.com/select-menu');

 await page.locator("//div[@id='withOptGroup']//div[@class='css-1wy0on6']").click();

 //1
//  const options=await page.locator("//div[@id='react-select-2-listbox']//div[@class='css-10wo9uf-option']")
                                     
//   await expect(options).toHaveCount(5);

//2
//  const options=await page.$$("//div[@id='react-select-2-listbox']//div[@class='css-10wo9uf-option']")
//  console.log(options.length)
//   await expect(options.length).toBe(5);

//3 select the options //#react-select-2-placeholder
const options=await page.$$("//div[@id='react-select-2-listbox']//div[@class='css-10wo9uf-option']");
 for(let option of options){
   const value=await option.textContent();
   // @ts-ignore
   if(value.includes('Another root option')){
        await option.click();
        break;
   }
 }

await page.waitForTimeout(5000);




})