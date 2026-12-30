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

/*
git fetch origin
git checkout my-feature-branch
git rebase origin/main          # or: git merge origin/main
# Git stops and reports a conflict
git status                      # shows conflicted files
# open OrderPage.java, fix the markers, keep the right code
git add OrderPage.java
git rebase --continue
# run the related tests locally
git push --force-with-lease     # needed only after a rebase


//tag[@attr='value']                  exact match
//tag[contains(text(),'abc')]         partial text
//tag[contains(@class,'abc')]         partial attribute
//tag[starts-with(@id,'abc')]         starts with
//tag[text()='abc']/parent::div       parent
//tag[text()='abc']/ancestor::div     any ancestor
//tag[text()='abc']/following-sibling::td   next sibling
(//tag)[1]                            first match
//tag[@a='1' and @b='2']              AND condition
//tag[not(@disabled)]                 NOT condition */
