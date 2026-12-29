 const { expect } = require('@playwright/test');
exports.LoginPage=
class LoginPage{

    /**
     * @param {import('@playwright/test').Page} page
     */

    constructor(page){

        this.page=page;
        this.loginlink='#login2';
        this.usernameInput='#loginusername';
        this.passwordInput='#loginpassword';
        this.loginButton="//button[text()='Log in']";
    }
    
    async gotoLoginPage(){

        await this.page.goto('https://www.demoblaze.com/index.html');
    };

    // @ts-ignore
    async login(username,password){
         await this.page.locator(this.loginlink).click();
         await this.page.locator(this.usernameInput).fill(username);
         await this.page.locator(this.passwordInput).fill(password);
         await this.page.locator(this.loginButton).click();
    };
}