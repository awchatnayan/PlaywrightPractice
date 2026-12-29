// @ts-nocheck
import {test,expect} from '@playwright/test'

test('Single selected drop down', async ({page}) => {
   await page.goto('https://testautomationpractice.blogspot.com/#')

    //multiple options to select the value from the drop down 

    // await page.locator('#country').selectOption('France');//visible tex
    // await page.locator('#cuntry').selectOption({label:'France'});//by label
    // await page.locator('#country').selectOption({value:'france'});//by value
    // await page.locator('#country').selectOption({index:3});//by index
    // await page.selectOption('#country','India');//by text 

    //assertion we applied over the drop down 
    //1) chech the no of option in the dropdown--approch 1
    //  const values=await page.locator('#country option');
    //  await expect(values).toHaveCount(10);

    //2) chech the no of option in the dropdown--approch 2
    //  const values=await page.$$('#country option');//used $$ to get the values in array 
    //     console.log("values num are ",values.length);
    //      await expect(values.length).toBe(10);

    //3) check presence of value in the drop down --approch 1
        // const content=await page.locator('#country').textContent();
        // console.log(content);
        // await expect(content.includes('France')).toBeTruthy();
        
        //Better approach 1: Get all options as an array, then check exactly
        // const options = await page.locator('#country option').allTextContents();
        // console.log(options);
        // expect(options).toContain('France');

    //4) check presence of value in the drop down --approch 2
        // const options=await page.$$('#country option');
        // let status=false;
        // for(let option of options)
        // {
        //     let value= await option.textContent();
        //     if(value.includes('India')){
        //         status=true;
        //         break;
        //     }
        // }

        //5) select options from the drop down ---it is used usually for drop down don't have select tag 
        const options=await page.$$('#country option');
        for(let option of options)
        {
            // console.log(await option.textContent());
            let value= await option.textContent();
            if(value.includes('India')){
               await page.selectOption('#country',value);
                break;
            }
        }


    await page.waitForTimeout(5000);



})