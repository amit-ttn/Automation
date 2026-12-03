const {test, request, expect} = require('@playwright/test')
const {APIUtils} = require("D:\\Automation\\utils\\APIUtils.js");

const loginPayload = {userEmail: "Amit6396@gmail.com", userPassword: "Ami@123456789"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let response;
// let token;

test.beforeAll(async () => {


    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

});


//before test1, test2, test3

//create order is success
test("Api placing the order", async ({page}) => {


    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client")
    await page.locator("button[routerlink*='myorder']").click();

    page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();

    await page.pause()

})

//verify if the order is created is showing in history page
//precondition - create order
