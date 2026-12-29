// @ts-nocheck
class BasePage{
         /** 
         * @param {import('@playwright/test').Page} page
         */

    constructor(page){
        this.page=page;
    };

    async open(url){
        await this.page.goto(url);
    }
}

class LoginPage extends BasePage{

    constructor(page){
        super(page); // call the parent constructor
        this.username=page.locator("#username");
        this.password=page.locator("#password");
        this.btn_login=page.locator('#button');

    }
    async login(username , password){
            await this.username.fill(username);
            await this.password.fill(password);
            await this.btn_login.click();
    }

}