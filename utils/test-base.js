const base= require("@playwright/test");

exports.customTest = base.test.extend(
{
 testDataForOrder : {
     username : "Amit6396@gmail.com",
     password : "Ami@123456789",
     productName : "ZARA COAT 3"

 }
})
