const {test ,expect} = require("@playwright/test")

test("Event creation",async({page})=>{

    await page.goto("https://eventhub.rahulshettyacademy.com")
    await page.locator("#email").fill("Amit@yahoo.com")
    await page.locator("#password").fill("A@123456789")
    await page.locator("#login-btn").click()
    await expect(page.locator("div a span.inline-flex")).toBeVisible();
    //await page.locator("#nav-events").click()
    //await page.locator("button svg.w-4").click()
    await page.locator(".relative button ").first().click()
    await page.locator("[href='/admin/events']").first().click()
    await page.locator("#event-title-input").fill("office party")
    await page.getByPlaceholder("Describe the event…").fill("Hello Everyone there is office party you all are invited")

    const dropdown = page.locator("#category")
    // await  dropdown.click()
    await dropdown.selectOption("Festival")
    await page.locator("#city").fill("Delhi")
    await page.locator("#venue").fill("connoght palace")


})