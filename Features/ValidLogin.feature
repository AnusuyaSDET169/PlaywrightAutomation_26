Feature: OnlineShopping

  Scenario: Online shopping scenario

    Given Login to Shopping site with "anus@gmail.com" and "Vinod123"
    When Select the required product "ZARA COAT 3"
    Then Verify if selected product 
    When Enter the payment info
    Then Validate OrderPlaced with id





