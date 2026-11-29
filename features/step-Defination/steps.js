const {When,Then,Given} = require('@cucumber/cucumber')
const {POManager} = require ("D:\\Automation\\pageObjects\\POManager.js");

Given('a login to Ecommerce application with {username} and {password}',async function (username, password) {
    // Write code here that turns the phrase above into concrete actions

    const poManager = new POManager(page);
    const products = page.locator(".card-body");

    // const loginPage = new LoginPage(page);
    const loginPage = poManager.loginPage;
    await loginPage.goto()
    await loginPage.validLogin(data.username, data.password)
});

When('Add {string} to Cart', function (string) {
    // Write code here that turns the phrase above into concrete actions
    return 'pending';
});

Then('verify {string} is displayed into the Cart', function (string) {
    // Write code here that turns the phrase above into concrete actions
    return 'pending';
});

When('Enter valid details and place the Order', function () {
    // Write code here that turns the phrase above into concrete actions
    return 'pending';
});

Then('verify order is present in the orderHistory', function () {
    // Write code here that turns the phrase above into concrete actions
    return 'pending';
});