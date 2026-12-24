Feature: OnlineShopping
@validlogin
  Scenario: Online shopping scenario

    Given Login to Shopping site with "anus@gmail.com" and "Vinod123"
    When Select the required product "ZARA COAT 3"
    Then Verify if selected product 
    When Enter the payment info
    Then Validate OrderPlaced with id

   Scenario Outline: Online shopping scenario

    Given Login to Shopping site with "<username>" and "<password>"
    When Select the required product "ZARA COAT 3"
    Then Verify if selected product 
    When Enter the payment info
    Then Validate OrderPlaced with id

    Examples:
    | username     |password |
    |anus@gmail.com|Vinod123 |
    |vini@gmail.com|Yara@123 |




#  npx cucumber-js --tags "@validlogin" --format html:cucumber-report.html --exit





