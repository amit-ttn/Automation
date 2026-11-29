const {test, expect} = require('@playwright/test');

// test('First Playwright test',async  ()=>{
//    //playwright code
//    //step1
//    //step2
//    //step3
// });

// for function keyword we can use fat arrow =>

test('@Web Browser Context Playwright test',async  ({browser})=>{

    //chrome- plugins/cookies
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://google.com");
    //get title - assertion
    console.log(await page.title())
    await expect(page).toHaveTitle("Google");


});

test('Page Playwright test',async  ({page})=>{

   await page.goto("https://yahoo.com");

});

test('Login form filling',async  ({page,browser})=>{
     const context = await browser.newContext();
     const form = await context.newPage();
     //page.route('**/*.{jpg,png,jpeg}',route=> route.abort());

    const userName =  page.locator("#username")
    const signIn =  page.locator("#signInBtn")

    const cardTitle = page.locator(".card-body a")
    page.on('request',request=>console.log(request.url()));
    page.on('response',response=> console.log(response.url(),response.status()));
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    //css
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("Learning@830$3mK2")
    await signIn.click()
    //wait untill this locator shown
    // console.log( await page.locator("[style*='block']").textContent())

    // await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    // //type -fill
    // await userName.fill("");
    // await userName.fill("rahulshettyacademy");
    await signIn.click()

    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).textContent());
    console.log(await cardTitle.last().textContent());

    const allTitle = await cardTitle.allTextContents();
    console.log(allTitle);



})



test("SignUp form filling",async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.locator("#userEmail").fill("Amit6396@gmail.com")
    await page.locator("#userPassword").fill("Ami@123456789")
    await page.locator("#login").click()
    console.log( await page.locator(".left.mt-1").textContent())
    //await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

})

//rahulshettyacademy.com/client/auth/register
//https://rahulshettyacademy.com/client/#/auth/login


test('@Web UI Controls',async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName =  page.locator("#username")
    const signIn =  page.locator("#signInBtn")
    const dropdown = page.locator("select.form-control");
    const documentLink = page.locator("[href*='documents-request']");
    await dropdown.selectOption("consult");

    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    // await page.pause();
    await page.locator('#terms').waitFor()
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    // await expect(documentLink).toHaveAttribute("class","blinkingTexts");

})

test('Child window handle', async ({browser}) => {
    //const userName =  page.locator("#username")
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] =await Promise.all(
    [context.waitForEvent('page'), //listen for any new page pending,rejected,fullfilled
    documentLink.click(),
    ]) // new page is opened

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain = arrayText[1].split(" ")[0]
    // console.log(domain);
    await page.locator("#username").fill(domain)
    await page.pause();
    console.log(await page.locator("#username").inputValue());

})

