import{test,expect} from '@playwright/test'

test('IFrame handling', async ({page})=>{
 
    await page.goto('https://ui.vision/demo/webtest/frames/');

    //To  find ttal no of frames
    // const totalFrames = await page.frames();
    // console.log('Toatl Frames are:'+totalFrames.length)

//Using Frame object
//1)using frame name 
// const frame1 = await page.frame('frame name')

// //1)using frame url
// const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
// await frame1.fill("//input[@name='mytext1']","Kamesh")
// await page.waitForTimeout(5000)

//Using Frame Locator
//  const element = await page.frameLocator("//frame[@src='frame_1.html']").locator("//input[@name='mytext1']");
// await element.fill('Kamesh')
// await page.waitForTimeout(5000)

//Handling Nested Frame
 const frame3 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'})
 const childFrames = await frame3.childFrames();
console.log(childFrames.length);

await childFrames[0].locator("(//div[@class='AB7Lab Id5V1'])[1]").check();
 await page.waitForTimeout(8000)
})