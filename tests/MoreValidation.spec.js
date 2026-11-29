const {test,expect} = require('@playwright/test')
const path = require("node:path");

// test.describe.configure({mode:'parallel'})
test.describe.configure({mode:'serial'})
test("@Web Popup validation",async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    // await page.goto("https://google.com")
    // await page.goBack()
    // await page.goForward()

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click()
    await expect(page.locator("#displayed-text")).toBeHidden()
    page.on('dialog',dialog =>dialog.accept());
    await page.locator("#confirmbtn").click()

    // page.on('dialog',dialog =>dialog.dismiss());
    // await page.locator("#confirmbtn").click()
    await page.locator("#mousehover").hover();

    const framesPage = page.frameLocator("#courses-iframe")
    await framesPage.locator("li a[href*='lifetime-access']:visible").click()
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);

})

test("screenshot and visual comparison",async ({page})=>
{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")


    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:'partialscreenshot.png'})
    await page.locator("#hide-textbox").click()
    await page.screenshot({path:'screenshot.png'})
    await expect(page.locator("#displayed-text")).toBeHidden()

});

//screenshot -store --> screenshot

test("visual testing",async ({page})=>{

    await page.goto("https://google.com/");
    // await page.timeout(5000);
    expect(await page.screenshot()).toMatchSnapshot('landing.png')
})