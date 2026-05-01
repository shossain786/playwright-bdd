@ui-components @tabs
Feature: Tab Navigation
  As a user
  I want to switch between tabs
  So that I can verify tab content switching and active state behaviour

  Background:
    Given I am on the practice hub homepage
    And I navigate to the modern UI section

  @sanity @regression
  Scenario: Profile tab is active by default
    Then the "Profile" tab should be active

  @regression
  Scenario: Clicking Settings tab shows Settings content
    When I click the "Settings" tab
    Then the "Settings" tab should be active
    And the "Settings" tab panel should be visible

  @regression
  Scenario: Clicking Activity tab shows Activity content
    When I click the "Activity" tab
    Then the "Activity" tab should be active
    And the "Activity" tab panel should be visible

  @regression
  Scenario: Clicking Billing tab shows Billing content
    When I click the "Billing" tab
    Then the "Billing" tab should be active
    And the "Billing" tab panel should be visible
