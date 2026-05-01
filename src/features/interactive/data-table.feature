@interactive @data-table
Feature: Dynamic Data Table
  As a user
  I want to perform CRUD operations on the dynamic data table
  So that I can verify table manipulation behaviours

  Background:
    Given I am on the practice hub homepage
    And I navigate to the interactive elements section

  @smoke @sanity @regression
  Scenario: Data table is loaded with rows
    Then the dynamic data table should be visible
    And the data table should have at least 1 row

  @regression
  Scenario: Add a new row to the data table
    Given I note the current data table row count
    When I click "Add Row" on the data table
    Then the data table row count should have increased by 1

  @regression
  Scenario: Delete a selected row from the data table
    Given I note the current data table row count
    When I select the first row in the data table
    And I click "Delete Selected" on the data table
    Then the data table row count should have decreased by 1

  @regression
  Scenario: Click Edit on the first row
    When I click the edit button on the first data table row
    Then the first row should enter an editable state

  @regression
  Scenario: Sort the table by Name column
    When I click the "Name" column header on the data table
    Then the data table should be sorted by name
