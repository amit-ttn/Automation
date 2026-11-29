const base = require('@playwright/test');
const {request} = require("@playwright/test");
const {APIUtils} = require("./APIUtils");
const loginPayload = {userEmail: "Amit6396@gmail.com", userPassword: "Ami@123456789"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}


exports.custometest = base.test.extend(
    {
    authenticatedPage : async({browser},use)=>
{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.locator("#userEmail").fill('Amit6396@gmail.com')
    await page.locator("#userPassword").fill("Ami@123456789")
    await page.locator("#login").click()
    console.log(await page.locator(".left.mt-1").textContent())
    await page.waitForLoadState('networkidle');

    await use(page);
    //tear down
    await context.close()
},
    createOrder : async({},use)=>
    {

        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const response = await apiUtils.createOrder(orderPayload);
        await use(response);
        await apiContext.dispose();
    },

        testDataForOrder :{
        productName : 'ADIDA ORIGINAL'
        }
    })
