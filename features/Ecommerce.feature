Feature: Ecommerce Validation

Scenario: Plcaing the Order
Given a login to Ecommerce application with "ami@gmail.com" and "Ami@123456789"
When Add "ZARA COAT 3" to Cart
Then verify "ZARA COAT 3" is displayed into the Cart
When Enter valid details and place the Order
Then verify order is present in the orderHistory

    