import { test, expect, chromium } from '@playwright/test';

test('handling multiple pages', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page1 = await context.newPage();
    const page2 = await context.newPage();

    console.log('no of pages are:', context.pages().length);

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRM');

    await page2.goto('https://orangehrm.com/');
    await expect(page2).toHaveTitle(/OrangeHRM/);

    await browser.close();
});

//by using context fixture 

test('handling multiple pages with context fixture', async ({ context }) => {

    const page1 = await context.newPage();
    const page2 = await context.newPage();

    console.log('no of pages are:', context.pages().length);   // 2

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRM');

    await page2.goto('https://orangehrm.com/');
    await expect(page2).toHaveTitle(/OrangeHRM/);
});

test.only('handling multiple pages/windows', async ({ context }) => {

    const page1 = await context.newPage();

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRM');
    const pagePromise = context.waitForEvent('page');

    await page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click();

   /* A Promise is JavaScript's way of saying: "this value isn't ready yet, but I promise to give it to you later."
    Everyday analogy
    You order food at a restaurant and get a token number. The token is not the food. It is a promise that the food will arrive. You can keep doing other things, and when your number is called, you collect the food.
    pagePromise is the token.
    newPage is the food (the actual new tab).*/

    const newPage = await pagePromise;
    await expect(newPage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM');

    await page1.waitForTimeout(3000);
    await newPage.waitForTimeout(3000);

});




