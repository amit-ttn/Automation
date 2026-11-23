const {test, expect} = require("@playwright/test");

test("SignUp form filling", async ({page}) => {

    const email = "Amit6396@gmail.com"
    const products = page.locator(".card-body");
    const productName = 'ZARA COAT 3'
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.getByPlaceholder("email@example.com").fill(email)
    await page.getByPlaceholder("enter your passsword").fill("Ami@123456789")
    await page.getByRole("button",{name:'Login'}).click();
    // await page.locator("#login").click()
    console.log(await page.locator(".left.mt-1").textContent())
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    // await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add to Cart"}).click();
    //
    // await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
    //
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add to Cart"}).click();

    await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();

    await page.locator("div li").first().waitFor();
    await expect (page.getByText("ZARA COAT 3")).toBeVisible();


    await page.getByRole("button",{name:"Checkout"}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind");


    await page.getByRole("button",{name:'India'}).nth(1).click();

    page.getByText("PLACE ORDER").click();

    await expect (page.getByText("Thankyou for the order.")).toBeVisible();





})

