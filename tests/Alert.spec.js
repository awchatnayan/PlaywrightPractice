import{test,expect} from '@playwright/test'

test.skip('Handle simple alert',async({page})=>{
    
    await page.goto('https://testautomationpractice.blogspot.com/#');

    // for handle the alert in the playwright we need to enbale the Dialog handler 
    //enable the handler
     page.on('dialog', async dialog =>{
        //here we will specfythe things need to be done before the alert 
         expect(dialog.type()).toContain('alert');
         expect(dialog.message()).toContain('I am an alert box!');
         dialog.accept();
     })
    
     //here we will click on the element to get the alert 
     await page.click('#alertBtn');

     await page.waitForTimeout(5000);

})

test.skip('Handle confirmation alert',async({page})=>{
    
    await page.goto('https://testautomationpractice.blogspot.com/#');

    // for handle the alert in the playwright we need to enbale the Dialog handler 
    //enable the handler
     page.on('dialog' , async dialog =>{
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('Press a button!');
        dialog.accept();//click on ok 
        // dialog.dismiss();//click on cancel 
        
     })
    
     //here we will click on the element to get the alert 
     await page.click('#confirmBtn');
     await expect(page.locator('#demo')).toHaveText('You pressed OK!');
     await page.waitForTimeout(5000);

})

test('Handle promt alert',async({page})=>{
    
    await page.goto('https://testautomationpractice.blogspot.com/#');

    // for handle the alert in the playwright we need to enbale the Dialog handler 
    //enable the handler
     page.on('dialog' ,async dialog =>{
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter');

       await dialog.accept('kamesh');//click on ok 
    //  dialog.dismiss();//click on cancel 
        
     })
    
     //here we will click on the element to get the alert 
     await page.click('#promptBtn');
     await expect(page.locator('#demo')).toHaveText('Hello kamesh! How are you today?');
    //  await expect(page.locator('#demo')).toHaveText('User cancelled the prompt.');
     await page.waitForTimeout(5000);

})

/*
page.on means "tell me when something happens in the browser, and I'll run this code.
" It's like a CCTV alarm: the event happens, your function runs.

js
page.on('eventName', data => {
  // runs every time the event happens
});
Other events you can listen to

1. dialog (alert, confirm, prompt popups)

js
page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept(); // or dialog.dismiss()
});

Note:- If you don't listen, Playwright dismisses the popup automatically. 
Add the listener before the click that opens it.

2. console (what we already used)

js
page.on('console', msg => console.log(msg.text()));

3. pageerror (uncaught JavaScript crash)

js
page.on('pageerror', e => console.log(e.message));

4. response (find failing API calls)

js
page.on('response', r => {
  if (r.status() >= 400) console.log(r.status(), r.url());
});

5. request (see every call the page sends)

js
page.on('request', r => console.log(r.method(), r.url()));

6. requestfailed (call never completed, such as a network error)

js
page.on('requestfailed', r =>
  console.log(r.url(), r.failure()?.errorText));

7. download (file download)

js
page.on('download', d => console.log(d.suggestedFilename()));

8. popup (a new tab opens)

js
page.on('popup', p => console.log('new tab:', p.url()));

9. filechooser (file upload dialog)

10. load, domcontentloaded, close, crash: page lifecycle events.

Related tools
page.once('event', fn): listens one time only.
page.off('event', fn): stops listening.
page.waitForEvent('event'): waits right now for one event. Better for downloads and popups:
js
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByText('Export').click(),
]);

*/