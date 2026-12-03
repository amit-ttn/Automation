const {test, request, expect} = require('@playwright/test')
const {APIUtils} = require("D:\\Automation\\utils\\APIUtils.js");

const loginPayload = {userEmail: "Amit6396@gmail.com", userPassword: "Ami@123456789"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
const fakePayLoadOrder = {data: [], message: "No Orders"};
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
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrder);
            route.fulfill(
                {
                    response,
                    body,
                }
            )
            // intercepting response - api response=> {playwright fake response} - browser->render data on front end
        });

    await page.locator("button[routerlink*='myorder']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    // await page.pause();
    console.log(await page.locator(".mt-4").textContent());

})


