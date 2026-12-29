import { test, expect, chromium } from '@playwright/test';

// following are the reporters provided by the playwirght 
//list , line , dot , html , json(json file) ,junit (xml file)
// we need to add this in the config file or we can add command --reporter=list 
/*reporter: [['html'],['list'],['line']
            ,['json',{outputFile:'resultts.js'}],
            ['junit',{outputFile:'resultts.xml'}]],*/
//we can add externa report like allure etc..
    // npm ls allure-playwright
    // npm i -D allure-commandline
    // npx allure serve allure-results

test('handling multiple pages with context fixture', async ({ context }) => {

    const page2 = await context.newPage();
    await page2.goto('https://orangehrm.com/');
    await expect(page2).toHaveTitle(/OrangeHRM/);
    //OrangeHRM: All in One HR Software for Businesses | OrangeHRM
});

test('handling multiple pages/windows', async ({ context }) => {

    const page1 = await context.newPage();

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRMm');
});

//for allure report commands
    // npm ls allure-playwright
    // npm i -D allure-commandline
    // npx allure serve allure-results


