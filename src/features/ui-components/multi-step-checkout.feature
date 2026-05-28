@ui-components @checkout
Feature: Multi-Step Checkout Form
  As a user
  I want to complete a multi-step checkout flow
  So that I can verify step navigation and form submission

  Background:
    Given I am on the practice hub homepage
    And I navigate to the modern UI section

  @sanity @regression
  Scenario: Complete full checkout flow successfully
    When I fill step 1 with personal details
    And I proceed to the next step
    And I fill step 2 with shipping details
    And I proceed to the next step
    And I fill step 3 with payment details
    And I proceed to the next step
    And I submit the checkout order
    Then I should see an order confirmation

  @regression
  Scenario: Cannot advance step 1 without personal details
    When I attempt to proceed from step 1 without filling details
    Then I should see step 1 validation errors

  @regression
  Scenario: Back button returns to previous step
    When I fill step 1 with personal details
    And I proceed to the next step
    And I click the back button
    Then I should be back on step 1

  @regression
  Scenario: Step indicator reflects current step
    When I fill step 1 with personal details
    And I proceed to the next step
    Then the step indicator should show step 2 as current
