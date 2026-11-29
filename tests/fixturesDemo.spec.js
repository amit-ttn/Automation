const  {test,expect,request} = require('@playwright/test');
const {custometest} = require("D:\\Automation\\utils\\fixtures.js")

custometest("Fixtures demo",async ({authenticatedPage,createOrder,testDataForOrder})=>{

    //login to application/Create order to verify if the order is created from history page

    await  authenticatedPage.goto("https://rahulshettyacademy.com/client")
    await authenticatedPage.locator("button[routerlink*='myorder']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);




})