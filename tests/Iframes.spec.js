// @ts-nocheck
import{test,expect} from '@playwright/test'

test.skip('how to Handle iframe',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');

//frames which are link extenrnally called iframes ,it mainly have name(it may be present) and url(always there) 

// to find the total no of frames 
const allframes=await page.frames();
console.log(allframes.length);

// for (const f of allframes) {
//     console.log(f.url());
// }

// how to interacat with the frames 
//1) usign name and url 

// await page.frame('name');
// const frame1= page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'});
// await frame1.fill("[name='mytext1']",'welcome')

//2) approch 2

const inoutbox=await page.frameLocator('frame[src="frame_1.html"]').locator("[name='mytext1']");
await inoutbox.fill('sorry to say')

await page.waitForTimeout(5000);


})

test('how to Handle nestediframe',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');

    // it also called as handle using frame object 
    const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'});
    await frame3.fill("[name='mytext3']",'welcome');


    //nested frame 
    const childframes=await frame3.childFrames();
    childframes[0].locator("//div[@id='i9']").check();

    await page.waitForTimeout(5000);


})