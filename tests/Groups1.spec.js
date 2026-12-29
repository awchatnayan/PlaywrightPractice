import { test, expect } from '@playwright/test'

test.describe('Group1',()=>{

test('test case 1', async ({ page }) => {
    console.log("this is test case 1")
});

test('test case 2', async ({ page }) => {
    console.log("this is test case 2")
});

test('test case 3', async ({ page }) => {
    console.log("this is test case 3")
});

});

test.describe('Group2',()=>{

test('test case 4', async ({ page }) => {
    console.log("this is test case 4")
});

test('test case 5', async ({ page }) => {
    console.log("this is test case 5")
});


});

