Feature: Sauce Demo E-commerce Application
  As a user of Sauce Demo
  I want to test the shopping functionality
  So that I can ensure the application works correctly

  Background:
    Given I navigate to the Sauce Demo application

  @smoke @login
  Scenario: Successful login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the products page
    And I should see "Products" header

  @regression @cart
  Scenario: Add multiple products to cart using data table
    When I login with username "standard_user" and password "secret_sauce"
    And I add the following products to the cart:
      | Product Name                  |
      | Sauce Labs Backpack           |
      | Sauce Labs Bike Light         |
      | Sauce Labs Bolt T-Shirt       |
    Then the cart badge should show "3" items
    When I navigate to the cart
    Then I should see all added products in the cart

  @regression @checkout
  Scenario: Complete end-to-end purchase flow
    When I login with username "standard_user" and password "secret_sauce"
    And I add "Sauce Labs Backpack" to the cart
    And I navigate to the cart
    And I proceed to checkout
    And I fill checkout information with firstName "John", lastName "Doe", and postalCode "12345"
    And I continue to checkout overview
    And I finish the order
    Then I should see the order confirmation message "Thank you for your order!"
    And I should see the "Back Home" button
