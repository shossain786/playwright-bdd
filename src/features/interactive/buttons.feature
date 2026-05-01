@interactive @buttons
Feature: Button Interactions
  As a user
  I want to interact with different button types
  So that I can verify click, double-click, right-click and state behaviours

  Background:
    Given I am on the practice hub homepage
    And I navigate to the interactive elements section

  @smoke @sanity @regression
  Scenario: Single click triggers a response
    When I single click the "Click Me" button
    Then I should see a single click confirmation

  @regression
  Scenario: Double click triggers a response
    When I double click the "Double Click" button
    Then I should see a double click confirmation

  @regression
  Scenario: Right click opens a context menu
    When I right click the "Right Click" button
    Then a context menu should appear

  @regression
  Scenario: Disabled button cannot be clicked
    Then the "Disabled Button" should be in a disabled state

  @regression
  Scenario: Toggle button enables a disabled button
    When I click the enable toggle button
    Then the previously disabled button should become enabled
