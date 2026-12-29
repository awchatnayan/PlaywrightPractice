import { test, expect } from '@playwright/test'

test('Mouse actions', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    //Mouse hover action
    await page.locator("//button[@class='dropbtn']").hover();

    await page.waitForTimeout(5000);

    //Right/contect click
    // await page.locator("//button[@class='dropbtn']").click({button:'right'});
    // await page.locator("//button[@class='dropbtn']").click({button:'left'});
    // await page.locator("//button[@class='dropbtn']").click({button:'middle'});

    //double click
    await page.locator("//button[@ondblclick='myFunction1()']").dblclick();
    await page.waitForTimeout(5000);

    //drag and drop 
    //Approach 1
    const sourcElement = await page.locator("//div[@id='draggable']");
    const targetElement = await page.locator("//div[@id='droppable']");
    // await sourcElement.hover();
    // await page.mouse.down();
    // await targetElement.hover();
    // await page.mouse.up();
    // await page.waitForTimeout(5000);

//Approach 2
await sourcElement.dragTo(targetElement);
    await page.waitForTimeout(5000);
})