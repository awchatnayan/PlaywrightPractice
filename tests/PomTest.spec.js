import { test, expect } from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"
import { HomePage } from "../pages/HomePage";
import { CartPage } from "../pages/CartPage";


test("test1", async ({ page }) => {

    //log in 
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('kamesh vaidya', 'Test@123');
    await page.waitForTimeout(3000);

    //home page 
    const homepage = new HomePage(page);
    await homepage.addProductToCart('Samsung galaxy s7');
    await page.waitForTimeout(3000);
    await homepage.gotoCart();
     await page.waitForTimeout(3000);

    //cart 
    const cartpage = new CartPage(page);
    const isProductInCart=await cartpage.checkProductInCart('Samsung galaxy s7');
    expect(isProductInCart).toBe(true);
    await page.waitForTimeout(3000);
})