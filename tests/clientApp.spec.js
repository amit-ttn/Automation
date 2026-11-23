const {test, expect} = require("@playwright/test");

test("SignUp form filling", async ({page}) => {

    const email = "Amit6396@gmail.com"
    const products = page.locator(".card-body");
    const productName = 'ZARA COAT 3'
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.locator("#userEmail").fill(email)
    await page.locator("#userPassword").fill("Ami@123456789")
    await page.locator("#login").click()
    console.log(await page.locator(".left.mt-1").textContent())
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);


    // await page.pause()
    // Zara Coar 3
    const count = await products.count();

    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator("b").textContent() == productName) {
            //add to cart

            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    // await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:100});
    //await page.locator("[placeholder*='Countery']").fill("ind",{delay:100});
    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();

    const optionCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionCount; i++) {
        const text = await dropdown.locator("button").nth(i).textContent()
        if (text === " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
    console.log(orderid);

    await page.locator("button[routerlink*='myorder']").click();

    // page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");


    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderid.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }

    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderid.includes(orderIdDetails)).toBeTruthy();
    await page.pause()


})

