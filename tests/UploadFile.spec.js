import{test,expect} from '@playwright/test'

test.skip("how to upload single file", async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //get the upload element 
    await page.locator('#singleFileInput').click();
    await page.locator('#singleFileInput').setInputFiles('tests/UploadFiles/Nayan_Awchat_Resume.pdf');
    
    await page.locator("//button[text()='Upload Single File']").click();
    await expect( await page.locator('#singleFileStatus')).toContainText('Single file selected: Nayan_Awchat_Resume.pdf, Size: 174204 bytes, Type: application/pdf');

    await page.waitForTimeout(5000);

})

test.only("how to upload multiple file", async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //get the upload element 
    await page.locator('#multipleFilesInput').click();
    await page.locator('#multipleFilesInput')
                            .setInputFiles(['tests/UploadFiles/Nayan_Awchat_Resume.pdf',
                            'tests/UploadFiles/Synechron SDET Interview Prep.pdf']);
    
    await page.locator("//button[text()='Upload Multiple Files']").click();
    await expect( await page.locator('#multipleFilesStatus')).toContainText('Multiple files selected:');

    await page.waitForTimeout(5000);

    //to remove the files 
    await page.locator('#multipleFilesInput').setInputFiles([]);

})