import { test, expect } from '@playwright/test'

//Simple Alert with OK btn
/*test('Simple Alert with OK btn', async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/#');

    // Enabling dialog window handler
    await page.on('dialog' , async dialog =>
    {
    expect(dialog.type()).toContain('alert')
    expect(dialog.message()).toContain('I am an alert box!')
    await dialog.accept()
    }
    )

    await page.click("//button[@id='alertBtn']");
    await page.waitForTimeout(5000);
})
*/

// Alert with OK and cancel btn
/*test('Alert with OK and cancel btn', async ({page})=>{
 await page.goto('https://testautomationpractice.blogspot.com/#');
    await page.on('dialog', async dialog =>
    {
       await expect(dialog.type()).toContain('confirm')
       await expect(dialog.message()).toContain('Press a button!')

       await dialog.dismiss();
    //    await dialog.accept();
        
    }
    )
    await page.click("//button[@id='confirmBtn']");
    await page.waitForTimeout(5000);
    })
*/

// Alert with Prompt box
test('Alert with Prompt box', async ({ page }) => {
 await page.goto('https://testautomationpractice.blogspot.com/#');
    await page.on('dialog', async dialog => {

        await expect(dialog.type()).toContain('prompt')
        await expect(dialog.defaultValue()).toContain('Harry Potter');

        await dialog.accept();
        // await dialog.dismiss();
    })

    await page.click("//button[@id='promptBtn']");
    await page.waitForTimeout(5000)

})
