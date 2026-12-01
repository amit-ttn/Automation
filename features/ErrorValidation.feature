Feature: Ecommerce Validation

  @Validation
  Scenario Outline: Plcaing the Order
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

  Examples:
    | username           | password      |
    | Amit6396@gmail.com | Ami@123456789 |
    | Ami@gmail.com      | Ami@123456789 |




   #parameterization, parallel,html,rerun failed test cases






    