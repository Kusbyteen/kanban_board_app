# Kanban MVP Plan

## Phase 1: Project scaffolding

- [x] Create a modern client-rendered Next.js app in `frontend` using TypeScript and a minimal, popular component stack.
- [x] Add a root `.gitignore` (or extend it if one exists) for Node, Next.js, build, and local environment artifacts.
- [x] Keep the README concise with install and run instructions.
- [x] Confirm the app starts locally and the initial page renders.

**Success criteria:** `frontend` contains a runnable Next.js application, generated files and local secrets are ignored, and the development server serves the initial page.

## Phase 2: Board experience

- [x] Build one responsive board with exactly five columns, populated with useful dummy cards on first load.
- [x] Allow column names to be renamed.
- [x] Support creating a card in a column and deleting an existing card; cards contain only a title and details.
- [x] Support dragging cards between columns with an accessible interaction and clear visual feedback.
- [x] Keep all state in memory; add no persistence, user management, archive, search, or filters.
- [x] Apply the supplied palette and create a polished, cohesive interface across desktop and small screens.

**Success criteria:** all requested board actions work in the browser, the board always has five columns, and a reload restores the initial dummy data without persistence.

## Phase 3: Unit and component checks

- [x] Add focused unit/component tests for card creation and deletion, column renaming, and moving cards between columns.
- [x] Cover important rendering states, including the initial dummy board and empty columns.
- [x] Run the test suite and resolve failures.

**Success criteria:** the test suite passes and verifies the core board behavior without introducing tests for out-of-scope features.

## Phase 4: Browser integration and finish

- [x] Add and run Playwright (or an equivalent browser-level tool) against the real app.
- [x] Verify initial load, column rename, card creation, card deletion, drag and drop, and responsive layout in a browser.
- [x] Fix defects found during integration checks and rerun relevant checks.
- [x] Start the development server and leave it running for review.

**Success criteria:** browser-level checks pass for the main user flows, the app is ready to use locally, and the final status includes the server address and verification performed.
