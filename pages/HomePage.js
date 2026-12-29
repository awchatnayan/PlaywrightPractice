// @ts-nocheck
exports.HomePage =
    class HomePage {
        /** 
         * @param {import('@playwright/test').Page} page
         */

        constructor(page) {
            this.page = page;
            this.productList = "//*[@id='tbodyid']//div//h4//a";
            this.addtoCartbtn = "//a[text()='Add to cart']";
            this.cart = '#cartur';
        }


        async addProductToCart(productName) {
            const productlist = await this.page.$$(this.productList);
            for (const product of productlist) {
                console.log(product.textContent());
                if (productName === await product.textContent()) {
                    await product.click();
                    break;
                }
            }
            await this.page.on('dialog', async dialog => {
                if (dialog.message().includes('Product added.')) {
                    await dialog.accept();
                }
            })
            await this.page.locator(this.addtoCartbtn).click();
        }

        async gotoCart() {
            await this.page.locator(this.cart).click();
        }





    }