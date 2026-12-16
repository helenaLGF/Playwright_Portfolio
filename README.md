# Playwright Portfolio
https://helenalgf.github.io/Playwright_Portfolio

## About the Project

This repository contains a collection of automated **REST API tests** developed with **Playwright** and **JavaScript**.

The objective is to demonstrate practical QA Automation skills through realistic API testing scenarios, including HTTP methods, authentication, data extraction, resource relationships, assertions, and automated test reporting.

The project focuses on validating API behavior and handling data across multiple requests.

## Tech Stack

- **Playwright** – API test automation using APIRequestContext
- **JavaScript** – Test scripting
- **Node.js** – JavaScript runtime
- **npm** – Dependency management
- **Allure** – Test reporting
- **GitHub Actions** – Continuous Integration
- **DummyJSON** – REST API used for test scenarios

## Project Structure

```text
playwright/
├── tests/
│   └── api/
│       ├── crud-api.spec.js
│       └── user-data-flow.spec.js
├── .github/
│   └── workflows/
│       └── allure-pages.yml
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Automated API Test Scenarios

### 1. CRUD API Tests

Automated tests covering the main HTTP methods:

- **GET** – Retrieve resources.
- **POST** – Create a resource.
- **PUT** – Replace an existing resource.
- **PATCH** – Partially update a resource.
- **DELETE** – Delete a resource.

The tests validate HTTP status codes and returned data.

### 2. Authentication and Data Flow

A multi-step API scenario demonstrating how to retrieve, extract, and reuse data across several API requests.

The scenario includes:

1. Authenticate a user through the login endpoint.
2. Retrieve and extract the access token and user ID.
3. Reuse the token to access the authenticated user's profile.
4. Retrieve the user's posts using the extracted ID.
5. Extract a comment and its associated post ID.
6. Retrieve the related post.
7. Retrieve the commenter's profile.
8. Verify data consistency and relationships between API resources.

This scenario demonstrates authentication, Bearer token handling, JSON data extraction, chained API requests, and cross-resource validation.

## Installation

Clone the repository:

```bash
git clone https://github.com/helenaLGF/Playwright_Portfolio.git
cd Playwright_Portfolio
```

Install dependencies:

```bash
npm install
```

## Running the Tests

Run all API tests:

```bash
npm run test:api
```

Run the CRUD tests:

```bash
npx playwright test tests/api/crud-api.spec.js
```

Run the authentication and data flow scenario:

```bash
npx playwright test tests/api/user-data-flow.spec.js
```

## Test Reports

The project uses Allure to generate detailed test reports.

After test execution, generate the report:

```bash
npx allure generate ./allure-results --clean -o ./allure-report
```

Open the report:

```bash
npx allure open ./allure-report
```

## Continuous Integration

GitHub Actions automates the API test execution and Allure report generation.

The workflow:

1. Checks out the repository.
2. Installs Node.js dependencies.
3. Executes the API tests.
4. Generates the Allure report.
5. Publishes the report through GitHub Pages.

## Project Goals

This portfolio demonstrates practical skills in:

- REST API test automation with Playwright.
- HTTP methods and CRUD operations.
- API authentication and Bearer tokens.
- JSON data extraction and reuse.
- Chained API requests.
- Validation of relationships between resources.
- Positive and negative API testing.
- Automated execution with GitHub Actions.
- Allure test reporting.

---

**Author:** Helena Le Goff  
**Repository:** [Playwright_Portfolio](https://github.com/helenaLGF/Playwright_Portfolio)
