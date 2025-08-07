# Readme of the test demo

## Test Case Management

Case number: tc-001. Assume there is a manual test case stored in test case management system.
And the manual case is designed and reviewed in the team, and triaged to be automated as a smoke test.

## Manual Test Case Design

Test case is designed as BDD Gherkin language. It is good to communicate between business analyst (user) and developers.

```
Scenario: Can send a GET request for a user by clicking on Send a Request button on Start Fresh page
Given a user opens Insomnia application
When click on Send a request button on Start Fresh page
And fill a GET request URL using pets API within Insomnia
And click on Send
Then the API request is successful
```

## Test Automation Implementation

It is implemented with the two following points.

- test.step structure

  The step description shows in Playwright HTML report as collapse layout, it is easy to understand which step is failed while mapping the manual steps in mind instead of direct locator operation failure.
  Expand the step description in HTML report, then view the detailed locator operations. It is good to analyze test failure.

- Page object model pattern

  It is good for test maintenance tasks as long term: test failure analysis and test issue fixing.

## Test Case Execution

Local test run:

```
npm run test:smoke:build -- tests/smoke/tc-001-send-get-request.test.ts --headed

npm run test:smoke:build -- tests/smoke/tc-001-send-get-request.test.ts --debug
```
