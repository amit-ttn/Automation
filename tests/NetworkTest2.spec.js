
const {test, expect} = require('@playwright/test');

test('Security test request interceptor', async ({page}) => {

    //login and reach orders page

    const email = "Amit6396@gmail.com"
    const products = page.locator(".card-body");
    const productName = 'ZARA COAT 3'
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.locator("#userEmail").fill(email)
    await page.locator("#userPassword").fill("Ami@123456789")
    await page.locator("#login").click()
    // console.log(await page.locator(".left.mt-1").textContent())
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.locator("button[routerlink*='myorders']").click()

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({url :'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b07bda6f1e24e33a3ca78c1'}))
    await page.locator("button:has-text('View')").first().click();

    await expect(page.locator("p").last()).toHaveText(("You are not authorize to view this order"));

})