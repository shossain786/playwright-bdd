@interactive @alerts
Feature: Alerts and Modals
  As a user
  I want to handle browser alerts, confirm dialogs, prompts, and modals
  So that I can verify dialog interaction behaviours

  Background:
    Given I am on the practice hub homepage
    And I navigate to the interactive elements section

  @sanity @regression
  Scenario: Accept a simple browser alert
    When I click the "Show Alert" button
    Then a browser alert should appear
    When I accept the browser alert
    Then the alert should be dismissed

  @regression
  Scenario: Accept a confirm dialog
    When I click the "Show Confirm" button
    And I accept the confirm dialog
    Then I should see a confirm accepted result

  @regression
  Scenario: Dismiss a confirm dialog
    When I click the "Show Confirm" button
    And I dismiss the confirm dialog
    Then I should see a confirm dismissed result

  @regression
  Scenario: Enter text in a prompt dialog
    When I click the "Show Prompt" button
    And I enter "Hello World" in the prompt
    Then I should see "Hello World" reflected in the result

  @sanity @regression
  Scenario: Open and close a modal dialog
    When I click the "Show Modal" button
    Then a modal dialog should be visible
    When I close the modal dialog
    Then the modal dialog should no longer be visible
