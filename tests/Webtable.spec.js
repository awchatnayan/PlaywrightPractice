import{test,expect} from '@playwright/test'

test("Handle web table",async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/#');

    //1) find the table 
        const table=await page.locator('#productTable');

    // 2)to handle web table we need to get no of rows and no of cloumns 

        const cloumns=await table.locator('thead th');//#productTable thead th
        const rows=await table.locator('tbody tr');//#productTable tbody tr

        console.log("no of rows "+ await rows.count());
        console.log("no od coloums "+ await cloumns.count());

    //3) to select check box for Smartwatch
    // here we are using filter fuction or how to used filter fuction 

        // const matchedrow=rows.filter({
        //     has:page.locator('td'),
        //     hasText:'Smartwatch'
        // })

    //here we check the box 
    // don't get confused we are filtering using matched row so locator is like (#productTable tbody tr td input)

        // await matchedrow.locator('input').check();//#productTable tbody tr input


    //4)callig the reusable fuction to select multiple product 
            // await selectProduct(rows,page,'Laptop');
            // await selectProduct(rows,page,'Smartphone');
            // await selectProduct(rows,page,'Wireless Earbuds');


    // 5)print all the product details using loop 
        //   for(let i=0;i<=await rows.count();i++){

        //      const row=rows.nth(i);//Picks the row at position i and stores it as a Locator called row.
        //      const tds=row.locator('td');//Searches inside that row only for its <td> cells. So tds is the set of cells in the current row.
                    
        //     for(let j=0;j<=await tds.count()-1;j++){

        //     console.log(await tds.nth(j).textContent());
        //      }
        // }
    // anothwe way to do the same 
            const rowCount = await rows.count();
             for (let i = 0; i < rowCount; i++) {
            const cells = await rows.nth(i).locator('td').allTextContents();
            console.log(cells); 
            }

    //6) for all product in the table with all pages 
             const pages=await page.locator('#pagination li');
             console.log("No of pages in the table " +await pages.count())

             for(let p=0;p<= await pages.count()-1;p++){

                if(p>0){
                   await pages.nth(p).click();
                }

                for(let i=0;i<= await rows.count();i++){
                    console.log(await rows.nth(i).locator('td').allTextContents());
                }
                
                await page.waitForTimeout(3000);

             }



        await page.waitForTimeout(3000);

})

//now to select the product we will create one reusable fuction so that we can select the multiple products 
         async function selectProduct(rows,page,productname){
            const matchedrow=rows.filter({
            has:page.locator('td'),
            hasText:productname
        })
        await matchedrow.locator('input').check();
        }