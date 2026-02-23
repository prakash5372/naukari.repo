# Naukri.com Automation Framework

A clean, minimal Playwright automation framework using TypeScript and Page Object Model.

## Tech Stack
- **Playwright** - Browser automation
- **TypeScript** - Type-safe code
- **Page Object Model** - Maintainable test structure

## Prerequisites
- Node.js v18+
- npm or yarn

## Installation

```bash
npm install
npx playwright install
```

## Project Structure

```
naukari.repo/
├── tests/                    # Test files
│   ├── login.spec.ts        # Login tests
│   ├── job-search.spec.ts   # Job search tests
│   ├── profile.spec.ts      # Profile tests
│   └── e2e.spec.ts          # End-to-end flow tests
├── pages/                    # Page Objects
│   ├── login.page.ts        # Login page object
│   ├── home.page.ts         # Home/Search page object
│   └── profile.page.ts      # Profile page object
├── utils/                    # Utilities
│   └── env.ts               # Environment configuration
├── playwright.config.ts      # Playwright configuration
├── package.json
├── tsconfig.json
├── .env                      # Environment variables (not committed)
├── .env.example              # Example environment file
└── README.md
```

## Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update credentials in `.env`:
```
BASE_URL=https://www.naukri.com
EMAIL=your_email@example.com
PASSWORD=your_password
```

## Running Tests

```bash
# Run all tests
npm test

# Run with headed browser
npm run test:headed

# Run in debug mode
npm run test:debug

# Run with UI mode
npm run test:ui

# View test report
npm run report
```

## Test Scenarios

| Test Suite | Description |
|------------|-------------|
| Login Tests | Valid login flow verification |
| Job Search Tests | Search for QA jobs in Hyderabad |
| Profile Tests | Profile page navigation |
| E2E Tests | Complete job search flow |

## Framework Features

- **Page Object Model** - Separates test logic from page structure
- **Environment Variables** - Secure credential management
- **TypeScript** - Strong typing for better code quality
- **HTML Reports** - Built-in test reporting
- **Auto-retry** - Failed tests retry on CI
- **Screenshots** - Captured on test failure
- **Video Recording** - Retained on failure

## CI/CD Integration

The framework is CI-ready with:
- Single worker execution for stability
- Automatic retries on CI
- HTML report generation
- Trace files for debugging

## Author

**QA Automation Tester**
- Experience: 3.1 years
- Location: Hyderabad
- Availability: Immediate joining
