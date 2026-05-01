@forms @registration
Feature: Registration Form
  As a new visitor
  I want to fill in the registration form
  So that I can validate all input field types and submission

  Background:
    Given I am on the practice hub homepage
    And I navigate to the forms section

  @smoke @sanity @regression
  Scenario: Successfully submit registration form with valid data
    When I fill the registration form with valid data
    And I submit the registration form
    Then I should see a registration success message

  @regression
  Scenario: Registration fails without required fields
    When I submit the registration form without filling required fields
    Then I should see registration validation errors

  @regression
  Scenario: Select country from dropdown
    When I select country "India" from the country dropdown
    Then "India" should be selected in the country field

  @regression
  Scenario: Select a gender radio button
    When I select gender "Male"
    Then the "Male" radio button should be selected

  @regression
  Scenario: Select multiple interest checkboxes
    When I select interests "Coding" and "Testing"
    Then the "Coding" interest should be checked
    And the "Testing" interest should be checked
