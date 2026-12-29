import { test, expect } from '@playwright/test'

test("page screenshot", async ({ page }) => {

    await page.goto('https://www.demoblaze.com/index.html');
    // await page.screenshot({path:'tests/Screenshots/'+Date.now()+'HomePage.png'});
    await page.screenshot({ path: 'tests/Screenshots/' + 'HomePage.png' })
});

test("full page screenshot", async ({ page }) => {

    await page.goto('https://www.demoblaze.com/index.html');
    await page.screenshot({ path: 'tests/Screenshots/' + 'HomePageFull.png', fullPage: true })
})

test("Element screenshot", async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');

    await page.locator("(//div[@class='card h-100'])[7]")
        .screenshot({ path: 'tests/Screenshots/' + 'HTCOneM9.png' });

})

//note :- we can add under use: {screenshot:'on' } in the playwright.config.js in
// --it will take screnshot of every test case and attched to the report 