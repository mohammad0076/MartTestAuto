Feature: Order Test on Mart

  Scenario:   Verify that Signin shouhld be success
    Given User navigates to the application
    Then User enter the email as "Testpatwary@gmail.com"
    Then User enter the password "12345678"
    And Click on the Signin button
    When User clicks on locate me
    Then User Picks location from Pick from map
    And User selects preferable "module" for orders
    Then User scroll down for "most Popular Food"
    Then User Click on product for modal view 
    And User added Product on cart 
    And User clicks on cart to proceed 
    And User clicks on proceed to Checkout
    And User click on "privacy policy" & "terms & condition" Cehckbox
    And User placed the order successfully
  

      #  Scenario: Verify that user Order successfulluy
  #   When User clicks on locate me
  #   And User selects "CAN - FMLA" from the dropdown
  #   And Check that the leave balance is visible 
  #   And User Select "From Date" of leave
  #   # And User Select "To Date" of leave
  #   And User fills in the leave comment as "I would like to request a full-day leave for family. Thank you."
  #   And User apply for the leave
  #   And Cehck that leave applied successfully
