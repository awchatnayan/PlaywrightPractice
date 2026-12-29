
import{test,expect} from '@playwright/test'

test('Webtable handling', async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

const table = await page.locator("//table[@name='BookTable']")

//Count the rows
const row = await page.locator("//table[@name='BookTable']//tbody//tr")
console.log("Row count is : ", await row.count());
await expect(await row.count()).toBe(7)

//Count the Columns
const Column = await page.locator("//table[@name='BookTable']//tbody//tr//th")
console.log("Row count is : ", await Column.count())
await expect(await Column.count()).toBe(4)

//Get particular value from table
// const matchedRow= row.filter({
//     has: page.locator('td'),
//     hasText : 'Master In Selenium'
// })
// await expect(await matchedRow.textContent()).toContain('Selenium');
// await expect(await matchedRow.textContent()).toContain('Mukesh');
// await expect(await matchedRow.textContent()).toContain('3000');

//Print all the data using loop
for(let i=0;i<await row.count();i++)
{
    const rows = row.nth(i);
    const tds = rows.locator('td')
    
    for(let j=0;j<await tds.count();j++)
    {
        console.log(await tds.nth(j).textContent())
    }
}

await page.waitForTimeout(5000)
})