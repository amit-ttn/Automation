import {test, expect} from "@playwright/test";

test('playwright special locators', async ({page}) => {


    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click()
    await page.getByLabel("Employed").click()
    await page.getByLabel("Employed").check()
    await page.getByLabel("Gender").selectOption("Female")
    await page.locator("[name='email']").fill("Amit@gmail.com")
    await page.getByPlaceholder("Password").fill("Amit@123456789")
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    //console.log(await page.getByText('Success! The Form has been submitted successfully!.').isVisible());

    //5 second default time for expect assertion --{timeout:10000} step level
    await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({timeout: 10000});
    // const text = await page.getByText('Success! The Form has been submitted successfully!.').textContent();
    // console.log(text);
    await page.getByRole("link", {name: "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
    // await page.pause()

    //locator (css) waitFor()

})


test('playwright timeout', async ({page}) => {

    test.setTimeout(60000);
    const slowExpect = expect.configure({timeout: 9000})

    page.setDefaultTimeout(9000);
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click()
    await page.getByLabel("Employed").click()
    await page.getByLabel("Employed").check()
    await page.getByLabel("Gender").selectOption("Female")
    await page.locator("[name='email']").fill("Amit@gmail.com")
    await page.getByPlaceholder("Password").fill("Amit@123456789")
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    //console.log(await page.getByText('Success! The Form has been submitted successfully!.').isVisible());

    //5 second default time for expect assertion --{timeout:10000} step level
    await slowExpect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
    // const text = await page.getByText('Success! The Form has been submitted successfully!.').textContent();
    // console.log(text);
    //Global => test => step
    await page.getByRole("link", {name: "Shop"}).click({timeout:15000});
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop Name");

    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
    // await page.pause()

    //locator (css) waitFor()

})