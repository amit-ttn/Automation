const {test, expect} = require("@playwright/test");
const {customTest} = require("../utils/test-base")
const {POManager} = require ("D:\\Automation\\pageObjects\\POManager.js");
//const {LoginPage} =require("D:\\Automation\\pageObjects\\LoginPage.js");
//const {DashboardPage} = require("D:\\Automation\\pageObjects\\DashboardPage.js");
//JSON>>String>>JS Object
const dataSet = JSON.parse(JSON.stringify(require("D:\\Automation\\utils\\PlaceOrderTestData.json")));

for (const data of dataSet) {


     {

        const poManager = new POManager(page);
        const username = "Amit6396@gmail.com"
        const password = "Ami@123456789";
        const products = page.locator(".card-body");
        const productName = 'ZARA COAT 3'
        // const loginPage = new LoginPage(page);
        const loginPage = poManager.loginPage;
        await loginPage.goto()
        await loginPage.validLogin(data.username, data.password)
        //const dashboardPage = new DashboardPage(page);
        const dashboardPage = poManager.dashboardPage;
        await dashboardPage.searchProductAddToCart(data.productName);
        await dashboardPage.navigateToCart();

        const cartPage = poManager.cartPage;
        await cartPage.verifyProductIsDisplayed(data.productName);
        await cartPage.Checkout();


        await dashboardPage.navigateToCart();
        const orderHistoryPage = poManager.getOrderHistoryPage();
        await orderHistoryPage.searchOrderAndSelect(orderId);
        expect(orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy();

        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderid.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }

        }
        // await page.pause()

        const orderIdDetails = await page.locator(".col-text").first().textContent();
        expect(orderid.includes(orderIdDetails)).toBeTruthy();

        expect(await page.locator(".text").first()).toHaveText(data.username);


    //     await page.locator("div li").first().waitFor();
    //     const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    //     expect(bool).toBeTruthy();
    //
    //     await page.locator("text=Checkout").click();
    //     await page.locator("[placeholder*='Country']").pressSequentially("ind");
    //     // await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:100});
    //     //await page.locator("[placeholder*='Countery']").fill("ind",{delay:100});
    //     const dropdown = await page.locator(".ta-results");
    //     await dropdown.waitFor();
    //
    //     const optionCount = await dropdown.locator("button").count();
    //     for (let i = 0; i < optionCount; i++) {
    //         const text = await dropdown.locator("button").nth(i).textContent()
    //         if (text === " India") {
    //             await dropdown.locator("button").nth(i).click();
    //             break;
    //         }
    //     }
    //
    //     await page.locator(".action__submit").click();
    //
    //     await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    //     const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
    //     console.log(orderid);
    //
    //     await page.locator("button[routerlink*='myorder']").click();
    //
    //
    //     await page.locator("tbody").waitFor();
    //     const rows = await page.locator("tbody tr");
    //
    //
    //     for (let i = 0; i < await rows.count(); ++i) {
    //         const rowOrderId = await rows.nth(i).locator("th").textContent();
    //         if (orderid.includes(rowOrderId)) {
    //             await rows.nth(i).locator("button").first().click();
    //             break;
    //         }
    //
    //     }
    //     // await page.pause()
    //
    //     const orderIdDetails = await page.locator(".col-text").first().textContent();
    //     expect(orderid.includes(orderIdDetails)).toBeTruthy();
    //
    //     expect(await page.locator(".text").first()).toHaveText(data.username);
    //
    //
    })
}


        const poManager = new POManager(page);
        const username = "Amit6396@gmail.com"
        const password = "Ami@123456789";
        const products = page.locator(".card-body");
        const productName = 'ZARA COAT 3'
        // const loginPage = new LoginPage(page);
        const loginPage = poManager.loginPage;
        await loginPage.goto()
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password)
        //const dashboardPage = new DashboardPage(page);
        const dashboardPage = poManager.dashboardPage;
        await dashboardPage.searchProductAddToCart(testDataForOrder.productName);
        await dashboardPage.navigateToCart();

    })

//test files will trigger parallel
// individual tests in the file will run in sequence
