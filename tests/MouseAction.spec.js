import{test,expect} from '@playwright/test'

test("All mouse actions", async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/#');

    // hover action
    await page.locator("//button[text()='Point Me']").hover();
    await page.locator("//a[text()='Laptops']").hover();

    // for right click action
    //  await page.locator('').click({button: 'right'});

    //double click action 
    await page.locator("//button[text()='Copy Text']").dblclick();
    expect( page.locator('#field2')).toHaveValue('Hello World!');

    //drag and drop action 
   const source= await page.locator("//div[@id='draggable']");
   const destination= await page.locator("//div[@id='droppable']");

   await source.dragTo(destination);

    await page.waitForTimeout(5000);

})