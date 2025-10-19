# TodoListFrontend

A simple, step-by-step guide to run the application, end-to-end tests, and Storybook.

Author: John Arlinton

## Prerequisites

- Node.js 18+ (20+ recommended)
- PNPM (`npm i -g pnpm`) or npm
- .NET SDK (to run the backend API)

## Run the Application

1. Install dependencies
   - `pnpm install`
2. Start the backend API (in a separate terminal)
   - `cd ../TodoListBackend/src/TodoListBackend.API`
   - `dotnet run`
   - API base: `http://localhost:5210/api`
3. Start the frontend
   - `pnpm start`
   - Open `http://localhost:4200`

## Run E2E Tests (Playwright)

1. Install Playwright browsers (one-time)
   - `pnpm dlx playwright install`
2. Ensure the backend is running
   - `dotnet run` in `../TodoListBackend/src/TodoListBackend.API`
3. Run the tests
   - `pnpm exec playwright test`
4. View the HTML report
   - `pnpm exec playwright show-report`
   - Or open `playwright-report/index.html`

## Run Storybook (Component Library)

- Start Storybook
  - `pnpm storybook`
  - Open `http://localhost:6006`
- Build static Storybook (optional)
  - `pnpm build-storybook` (outputs to `storybook-static/`)

## Unit Tests (Optional)

- `pnpm test`

## Notes

- The Playwright config auto-starts the frontend dev server; start the backend manually before running E2E tests.
- Frontend dev server runs at `http://localhost:4200`.
