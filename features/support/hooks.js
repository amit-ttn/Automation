const {Before, After, BeforeStep, AfterStep, Status} = require("@cucumber/cucumber");
const playwright = require("@playwright/test");
const {POManager} = require("D:\\Automation\\pageObjects\\POManager.js");
const {asyncWrapProviders} = require("node:async_hooks");

//Before({tags:"@Validation or @Regression"}
Before(async function () {

    this.browser = await playwright.chromium.launch({headless: false});
    const context = await this.browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});

BeforeStep(function () {

})
AfterStep(async function ({result}) {
    if (result.status == Status.FAILED) {
        await this.page.screenshot({path: "FAILED.png"});

    }
})

After(async function () {
    console.log("I am last to execute")
})