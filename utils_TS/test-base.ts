
import base, {Locator} from "@playwright/test";
import {test as baseTest} from '@playwright/test';
interface testDataForOrder{
    username:string;
    password:string;
    productName:string;

}

export const customTest = baseTest.extend<{testDataForOrder:testDataForOrder}>(
{
 testDataForOrder : {
     username : "Amit6396@gmail.com",
     password : "Ami@123456789",
     productName : "ZARA COAT 3"

 }
})
