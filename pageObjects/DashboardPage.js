const {expect} = require("@playwright/test");

class DashboardPage{
    constructor(page){

        // this.page = page;
        // this.products = page.locator(".card-body");
        // this.productText = page.locator(".card-body b");
        // this.cart= page.locator("[routerlink*='cart']")

        this.page = page;
        this.products = page.locator(".card-body");
    }


    async searchProductAddCart(productName)
    {

        console.log(titles);


        // await page.pause()
        // Zara Coar 3
        const count = await this.products.count();
                //add to cart

                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }


        }
    }
    {
        await this.cart.click();
    }

}

module.exports = {DashboardPage};