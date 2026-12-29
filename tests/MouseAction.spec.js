import{test,expect} from '@playwright/test'

test("All mouse actions", async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/#');

    // hover action
    await page.locator("//button[text()='Point Me']").hover();
    await page.locator("//a[text()='Laptops']").hover();

    // for right click action
   await page.locator('').click({button: 'right',clickCount:2,scroll:'auto'});

   
    // await page.locator('#btn').click({
    // button: 'right',        // 'left' | 'right' | 'middle'
    // clickCount: 2,          // number of clicks
    // delay: 100,             // ms between mouse down and up
    // modifiers: ['Shift'],   // hold Shift/Control/Alt/Meta while clicking
    // position: { x: 5, y: 5 }, // click at a point inside the element
    // force: true,            // skip actionability checks (use carefully)
    // timeout: 10000,         // max wait in ms
    // trial: true             // only check that it can be clicked, don't click
    // });

    // await locator.scrollIntoViewIfNeeded();   // scroll to the element
    // await page.mouse.wheel(0, 500);           // scroll down 500px
    // await page.mouse.wheel(500, 0);           // scroll right 500px 



    //double click action 
    await page.locator("//button[text()='Copy Text']").dblclick();
    expect( page.locator('#field2')).toHaveValue('Hello World!');

    //drag and drop action 
   const source= await page.locator("//div[@id='draggable']");
   const destination= await page.locator("//div[@id='droppable']");

   await source.dragTo(destination);

    await page.waitForTimeout(5000);

})