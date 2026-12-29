 
 //to run specific tag 
 //npx playwright test tests/Tag.spec.js --project chromium --grep "@smoke"

 // to skip the tag 
 // npx playwright test tests/Tag.spec.js --project chromium --grep "@regression" --grep-invert "@smoke"

 //for both 
 //npx playwright test tests/Tag.spec.js --project chromium --grep "@regression|@smoke"
 
 
 import{test,expect} from '@playwright/test'

 test("Test1@smoke",async ({page})=>{
    console.log("this is test case 1");
 });

 test("Test2@smoke",async ({page})=>{
    console.log("this is test case 2");
 });

 test("Test3@regression",async ({page})=>{
    console.log("this is test case 3");
 });

 test("Test4@regression",async ({page})=>{
    console.log("this is test case 4");
 });

 test("Test5@regression@smoke",async ({page})=>{
    console.log("this is test case 5");
 });

