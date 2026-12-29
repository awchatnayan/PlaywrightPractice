import { test, expect } from '@playwright/test'


test('test case 1',{tag:'@smoke'}, async ({ page }) => {
    console.log("this is test case 1")
});

test('test case 2',{tag:['@smoke','@regression']}, async ({ page }) => {
    console.log("this is test case 2")
});

test('test case 3',{tag:'@smoke'}, async ({ page }) => {
    console.log("this is test case 3")
});

test('test case 4',{tag:'@smoke'}, async ({ page }) => {
    console.log("this is test case 4")
});

test('test case 5',{tag:['@smoke','@lastone']}, async ({ page }) => {
    console.log("this is test case 5")
});




