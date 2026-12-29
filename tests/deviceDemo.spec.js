import{test ,expect ,devices} from '@playwright/test';
test.use({...devices['iPhone 11'] });

test.skip("device demo",async ({page})=>{
    await page.goto('https://www.saucedemo.com');
  await expect(page.locator('#login-button')).toBeVisible();
});


test.only("device demo with another way",async ({browser})=>{
    const constex=await browser.newContext({...devices['iPhone 11 Pro']});
    const page=await constex.newPage();
    await page.goto('https://www.saucedemo.com');
    await expect(page.locator('#login-button')).toBeVisible();
});