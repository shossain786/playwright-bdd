@shadow-dom
Feature: Shadow DOM Interactions
  As a user
  I want to interact with elements inside Shadow DOM
  So that I can verify Shadow DOM testing capabilities

  Background:
    Given I am on the practice hub homepage
    And I navigate to the shadow DOM section

  @sanity @regression
  Scenario: Shadow DOM content is rendered on the page
    Then the shadow DOM host should be present
    And shadow DOM content should be visible

  @regression
  Scenario: Type into a Shadow DOM input field
    When I type "Shadow Test" into the shadow DOM input
    Then the shadow DOM input should contain "Shadow Test"

  @regression
  Scenario: Click a button inside the Shadow DOM
    When I click the button inside the shadow DOM
    Then the shadow DOM button interaction should be registered
