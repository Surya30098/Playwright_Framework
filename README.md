# Playwright E2E Automation Framework

## Overview
This is a robust, scalable, and industry-standard end-to-end (E2E) automation framework built with Playwright and TypeScript. It is designed for web application testing, supporting data-driven, modular, and maintainable test practices.

## Key Features
- **Playwright with TypeScript**: Fast, reliable browser automation across Chromium, Firefox, and WebKit.
- **Page Object Model (POM)**: Clean separation of test logic and UI interactions for maintainability.
- **Data-Driven Testing**: Test data managed via CSV files, dynamically loaded per test case.
- **Dynamic Test Data Fixture**: Automatic mapping of test data to each test using unique testcase IDs.
- **Robust Logging**: Centralized logging using Winston for info, debug, error, and warn levels.
- **Screenshot Helper**: Per-step screenshots attached to Playwright HTML reports for traceability.
- **Network Logging**: All network requests, responses, and failures are captured and attached to the report.
- **Error Handling**: Try-catch blocks in page classes for error logging and screenshot capture.
- **Test Tagging & Filtering**: Use of `test.describe` and tags (`@smoke`, `@regression`, `@critical`) for selective execution.
- **Suite-Level Hooks**: Shared setup/teardown logic with `beforeAll`, `afterAll`, `beforeEach`, `afterEach`.
- **Parallel Execution**: Run tests in parallel for speed (`--workers` flag).
- **Custom Metadata**: Annotations for advanced reporting and filtering.
- **Environment Management**: URLs and credentials managed via `.env` and config helpers.

## Folder Structure
```
Playwright_Project/
├── src/
│   ├── pages/                # Page Object classes
│   ├── tests/                # Test specs
│   ├── testData/             # CSV test data
│   ├── utilities/            # Helpers (CSV, logger, screenshot, env)
│   └── config/               # .env and config files
├── playwright.config.ts      # Playwright configuration
├── README.md                 # Framework documentation
└── ...
```

## How It Works
- **Test Data**: Each test case is mapped to a row in the CSV file using a unique testcaseId. The fixture loads the correct data for each test.
- **Page Objects**: All UI interactions are encapsulated in page classes, with error handling and screenshot capture.
- **Logging**: Actions and errors are logged centrally and can be attached to reports.
- **Screenshots & Network Logs**: Every test step and network event is captured and attached to the Playwright HTML report.
- **Test Tagging**: Tests and suites are tagged for easy filtering and targeted execution.
- **Hooks**: Suite and test-level hooks manage setup, teardown, and shared logic.

## How to Run Tests

You can run tests using npm scripts for convenience:

- **All tests:**
  ```powershell
  npm test
  ```
- **Smoke tests only:**
  ```powershell
  npm run test:smoke
  ```
- **Regression tests only:**
  ```powershell
  npm run test:regression
  ```
- **Parallel execution:**
  ```powershell
  npm run test:parallel
  ```
- **View HTML report:**
  ```powershell
  npm run report
  ```

## Advanced Capabilities
- **Network and Custom Logging**: All network activity and custom logs are attached to the report.
- **Error Diagnostics**: Screenshots and logs on every error for fast debugging.
- **Extensible**: Easily add new pages, tests, data sources, or reporting integrations.
- **Environment Switching**: Use `.env` to switch between QA, PROD, etc.


## Next Steps / Roadmap
- Integrate with CI/CD (GitHub Actions, Azure DevOps, Jenkins)
- Add advanced reporting (Allure, custom dashboards)
- Support for API testing and mocking
- Enhanced test data management (DB, API, JSON)


