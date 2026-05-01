@forms @login
Feature: Login Form
  As a visitor
  I want to interact with the login form
  So that I can validate form behaviour and submission outcomes

  Background:
    Given I am on the practice hub homepage
    And I navigate to the forms section

  @smoke @sanity @regression
  Scenario: Successful login with valid credentials
    When I enter username "admin" and password "password123"
    And I click the login button
    Then I should see a login success message

  @regression
  Scenario: Login fails with empty credentials
    When I click the login button without entering credentials
    Then I should see a login validation error

  @regression
  Scenario: Login fails with invalid credentials
    When I enter username "invalid_user" and password "wrong_pass"
    And I click the login button
    Then I should see a login error message

  @sanity @regression
  Scenario: Remember me checkbox can be checked
    When I enter username "admin" and password "password123"
    And I check the "Remember me" checkbox
    Then the "Remember me" checkbox should be checked

  @regression
  Scenario Outline: Login outcome varies by credentials
    When I enter username "<username>" and password "<password>"
    And I click the login button
    Then I should see a login "<outcome>"

    Examples:
      | username     | password    | outcome |
      | admin        | password123 | success |
      | wrong_user   | wrong_pass  | error   |
