import{test,expect} from '@playwright/test'

test("how to handle date pickers", async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/#');

    //to handle the date pickers we follow below approch but it will changes according to the date picker

    const date="20";
    const month="August";
    const year="2027";

    //click on the date picker to open it 
    await page.locator('#datepicker').click();
    //get the current value of month and year 
   
    while(true){

         const currentmonth= await page.locator('.ui-datepicker-month').textContent();
        const currentyear= await page.locator('.ui-datepicker-year').textContent();

        if(currentmonth===month &&  currentyear===year){
            break;
        }
        await page.locator("//span[text()='Next']").click();

    }

    //here we select the date
    const dates= await page.$$("//a[@class='ui-state-default']");
    
    //we can select the date by 2 approche 
    //approch 1 -using loopig 

    // for(const dt of dates){

    //     if(await dt.textContent()===date){
    //         await dt.click();
    //         break;
    //     }
    // }

    //approch 2
     await page.locator("//a[@class='ui-state-default' and text()='"+ date +"']").click();
    await page.waitForTimeout(5000);

})