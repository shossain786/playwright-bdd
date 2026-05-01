@web-table
Feature: Web Table Operations
  As a user
  I want to interact with the web table page
  So that I can verify table display, sorting, and row management

  Background:
    Given I am on the web table page

  @smoke @sanity @regression
  Scenario: Web table is visible with column headers
    Then the web table should be visible
    And the web table should have column headers

  @smoke @regression
  Scenario: Web table contains expected employee data
    Then the web table should contain the name "Priya Sharma"
    And the web table should contain the name "Rajesh Kumar"

  @regression
  Scenario: Sort web table by Name column
    When I click the "Name" column header on the web table
    Then the web table should be sorted by name alphabetically

  @regression
  Scenario: Add a new row to the web table
    Given I note the current web table row count
    When I click "Add Row" on the web table
    Then the web table row count should have increased by 1

  @regression
  Scenario: Delete a row from the web table
    Given I note the current web table row count
    When I select a web table row and click delete
    Then the web table row count should have decreased by 1

  @regression
  Scenario: Select all rows using the header checkbox
    When I click the select all checkbox on the web table
    Then all web table rows should be selected
