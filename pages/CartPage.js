// @ts-nocheck
exports.CartPage =
    class CartPage {

        /**
         * 
         * @param {import('@playwright/test').Page} page 
         */


        constructor(page) {
            this.page = page;
            this.noOfProduct = "//tbody[@id='tbodyid']//tr//td[2]";
        }

        async checkProductInCart(productName) {
            const productList = await this.page.$$(this.noOfProduct);
            for (const product of productList) {
                console.log(product.textContent());
                if (productName === await product.textContent()) {
                    return true;
                    break;
                }
            }
        }

    }