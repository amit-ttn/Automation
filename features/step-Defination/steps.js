const {After, When, Then, Given, setDefaultTimeout} = require('@cucumber/cucumber')
const {POManager} = require("D:\\Automation\\pageObjects\\POManager.js");
const {expect} = require('@playwright/test');
const playwright = require('@playwright/test');


Given('a login to Ecommerce application with {string} and {string}', {timeout: 100 * 1000}, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions

    // this.browser = await playwright.chromium.launch({ headless: false });
    // const context = await this.browser.newContext();
    // this.page = await context.newPage();
    // this.poManager = new POManager(this.page);

    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.loginValid(username, password)
});

When('Add {string} to Cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.goToCart();
});

Then('verify {string} is displayed into the Cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    const cartPage = this.poManager.getCartPage();
    await cartPage.verifyProductIsDisplay(productName);
    await cartPage.Checkout();
});

When('Enter valid details and place the Order', async function () {
    // Write code here that turns the phrase above into concrete actions
    const orderReviewPage = this.poManager.getOrderReviewPage();
    await orderReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await orderReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});

Then('verify order is present in the orderHistory', async function () {
    // Write code here that turns the phrase above into concrete actions

    const orderHistoryPage = this.poManager.getOrderHistoryPage();
    await orderHistoryPage.navigateToOrders();
    await orderHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy();
});


Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
    // Write code here that turns the phrase above into concrete actions

    const userName = this.page.locator("#username")
    const signIn = this.page.locator("#signInBtn")
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//css
    await userName.fill(username);
    await this.page.locator("#password").fill(password)
    await signIn.click()
});

Then('Verify Error message is displayed', async function () {
    // Write code here that turns the phrase above into concrete actions

    console.log(await this.page.locator("[style*='block']").textContent())

    await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});





