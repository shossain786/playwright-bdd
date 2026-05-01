@advanced @file-upload
Feature: File Upload
  As a user
  I want to upload files using the file input control
  So that I can verify file upload handling

  Background:
    Given I am on the practice hub homepage
    And I navigate to the advanced section

  @sanity @regression
  Scenario: Upload a text file successfully
    When I upload the file "test-file.txt"
    Then the uploaded file name "test-file.txt" should be displayed

  @regression
  Scenario: Upload an image file successfully
    When I upload the file "test-image.png"
    Then the uploaded file name "test-image.png" should be displayed
