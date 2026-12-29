// @ts-nocheck
import{test,expect} from '@playwright/test'

let page;

test.beforeEach(async ({browser})=>{
    page= await browser.newPage();

    await page.goto('https://www.demoblaze.com/');
    //log in 
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill("kamesh vaidya");
    await page.locator('#loginpassword').fill("Test@123");
    await page.locator("//button[text()='Log in']").click();

});

test.afterEach(async ()=>{
//log out 
    await page.locator('#logout2').click();

})

test("log in test",async ({})=>{
    //home page 
    await page.waitForSelector('.hrefch');
    const products=await page.$$('.hrefch');
    expect(products).toHaveLength(9);
})

test("Add to cart ",async ({})=>{

    //add the product in the cart 
    await page.locator("//a[text()='Samsung galaxy s7']").click();
    
    await page.waitForSelector("[onclick='addToCart(4)']");
    await page.locator("[onclick='addToCart(4)']").click();

    //handle the dialoag
    await page.on('dialog', async dialog=>{
        await expect(dialog.message()).toContain('Product added.');
        await dialog.accept();
    });
    
})