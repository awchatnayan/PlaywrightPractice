// @ts-nocheck
import {test,expect} from '@playwright/test'
import { ECDH } from 'node:crypto';

test("Multi select drop down", async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

//select multiple option from thr drop down 
// await page.locator('#colors').selectOption(['Blue','Red','Green']);
// await page.selectOption('#colors',['Green','Yellow']);

//assertion 
//1) check the num of options in the drop down 
// const option=await page.locator('#colors option');
// await expect(option).toHaveCount(7);


//2) check the num of options in the drop down uisng js array
// const option=await page.$$('#colors option');
// console.log(option.length)
// await expect(option.length).toBe(7);

//3)check the presence of value in the drop down 
const options=await page.locator('#colors').textContent();
await expect(options.includes('Red')).toBeTruthy();



await page.waitForTimeout(5000);
})