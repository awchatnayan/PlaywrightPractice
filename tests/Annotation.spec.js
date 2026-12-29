import{test,expect, chromium} from "@playwright/test"

// following are the annotation provided by the playwirght 
//1) only():- when we want to execute or focused perticular test case 
//2) skip ():- when we want to skip the test case with some condition or intentionally 
//3) fixme ():- this basically we used when some fixed required like some know issue or which is raise but not resolved yet  
//4) fail():- it is a kind of negative testing we make the test case as fail() and if test case fails we pass the result 
            //:- if exp(fail) and actual(fail) fails result pass 
             //:- if exp(fail) and actual(pass) pass result fail 
//5) slow():- when any test case take time more than the settimeout or default timeout (30000) then 
            // we used this annotation to slower the execution 
            // it will make timeout triple exp:- timeout is 2000 then slow() will take 2000*3=6000 sec 



/*test.only("test case 1" , async ({page})=>{
    console.log("this is test 1");
});

test.skip("test case 2" , async ({page})=>{
    console.log("this is test 2");
});*/

// test("test case 3" , async ({page ,browserName})=>{
//     console.log("this is test 3");
//     if(browserName==='chromium'){
//         test.skip();
//     }
// });

// test.fail("test case 4" , async ({page})=>{
//     // test.fail();
//     console.log("this is test 4");
//     // expect(1).toBe(2);// exp is fail and actual is fail so pass 
//     expect(1).toBe(1);// exp is fail and actual is pass so fail 
// })

test("test case 4" , async ({page , browserName})=>{
    console.log("this is test 4");
    if(browserName==='chromium'){
        test.fail();
    }
})

// test("test case 5" , async ({page})=>{
//     test.fixme();
//     console.log("this is test 5");
// })

// test.slow("test case 6" , async ({page})=>{
//     // test.slow();
        // test.setTimeout(5000);
//     console.log("this is test 6");// this is increase the timeout by 3 
// })
