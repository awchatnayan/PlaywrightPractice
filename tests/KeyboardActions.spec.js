import{test,expect} from "@playwright/test"

test.only("keyboard actions", async ({page})=>{
    
    await page.goto('https://gotranscript.com/text-compare#diff');

    await page.locator("[name='text1']").fill("welcome to the playwright practice");

    // now keyborad actions part 
    //select the text 
    await page.keyboard.press('Control+A');

    //copy the text 
    await page.keyboard.press('Control+C');

    //press tab 
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');

    //paste the text 
    await page.keyboard.press('Control+V');


    // types the text character by character, firing key events
    //await page.keyboard.type('Hello World', { delay: 100 });

    // or on a locator (preferred)
    //await page.locator('#search').pressSequentially('Hello', { delay: 100 });


    await page.waitForTimeout(5000);

})