const {expect} = require("@playwright/test");

class DashboardPage{
    constructor(page){

        this.page = page;
        this.products = page.locator(".card-body");
        this.productText = page.locator(".card-body b");
        this.cart= page.locator("[routerlink*='cart']")
    }

    async searchProductAddToCart(productName){


        console.log(await this.page.locator(".left.mt-1").textContent())

        await this.page.locator(".card-body b").first().waitFor();
        const titles = await this.productText.allTextContents();
        console.log(titles);


        // await page.pause()
        // Zara Coar 3
        const count = await this.products.count();

        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator("b").textContent() == productName) {
                //add to cart

                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }


        }
    }
    async navigateToCart()
    {
        await this.cart.click();
    }

}

module.exports = {DashboardPage};