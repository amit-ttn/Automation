Feature: Ecommerce Validation


  @Regression
  Scenario: Plcaing the Order
    Given a login to Ecommerce application with "Amit6396@gmail.com" and "Ami@123456789"
    When Add "ZARA COAT 3" to Cart
    Then verify "ZARA COAT 3" is displayed into the Cart
    When Enter valid details and place the Order
    Then verify order is present in the orderHistory


  @Validation
  Scenario Outline: Plcaing the Order
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

    Examples:
      | username           | password      |
      | Amit6396@gmail.com | Ami@123456789 |

    