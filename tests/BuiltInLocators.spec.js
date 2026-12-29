import {test,expect} from '@playwright/test';

test('Built in locators', async ({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

const logo = await page.getByAltText('company-branding')
await expect(logo).toBeVisible();

await page.getByPlaceholder('Username').fill('Admin')
await page.getByPlaceholder('Password').fill('admin123')
// @ts-ignore
await page.getByRole('button',{type : 'submit'}).click();
const userName  = page.getByText('Dholu Doe');
await expect(userName).toBeVisible()
})