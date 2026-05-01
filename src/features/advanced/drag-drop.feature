@advanced @drag-drop
Feature: Drag and Drop
  As a user
  I want to drag elements to a drop zone
  So that I can verify drag and drop interactions

  Background:
    Given I am on the practice hub homepage
    And I navigate to the advanced section

  @sanity @regression
  Scenario: Drag first item into the drop zone
    When I drag the first draggable item to the drop zone
    Then the drop zone should contain the dragged item

  @regression
  Scenario: Dragged item is no longer in its source position
    Given the draggable area has at least one item
    When I drag the first draggable item to the drop zone
    Then the draggable source should have one fewer item
