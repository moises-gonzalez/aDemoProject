# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Playwright test automation project configured to test https://www.qa-practice.com/. The project uses Playwright's AI-powered agents (Planner, Generator, Healer) for intelligent test creation and maintenance.

## Essential Commands

### Running Tests
```bash
npm test                # Run all tests in headless mode
npm run test:ui         # Run tests with Playwright UI mode
npm run test:headed     # Run tests in headed mode (visible browser)
```

### Playwright Agents
The project has three AI agents configured in `.claude/agents/`:
- **playwright-test-planner**: Creates comprehensive test plans by exploring web pages
- **playwright-test-generator**: Transforms test plans into executable Playwright test code
- **playwright-test-healer**: Executes tests and automatically repairs failing tests

To use agents, invoke them through Claude Code's task system.

### Test Development
- Tests are located in the `./tests` directory
- `tests/seed.spec.ts` serves as a template/seed file for new tests
- Playwright config: `playwright.config.ts`

## Architecture

### Playwright Configuration
- **Base URL**: https://www.qa-practice.com/
- **Test directory**: `./tests`
- **Browsers**: Chromium, Firefox, WebKit (all configured)
- **Parallel execution**: Enabled by default
- **Retry strategy**: 2 retries in CI, 0 locally
- **Tracing**: On first retry only

### MCP Integration
The project uses Model Context Protocol (MCP) for Playwright integration:
- MCP config: `.mcp.json`
- Server: `playwright-test` MCP server provides browser automation tools
- Package: `@playwright/mcp` (v0.0.46) installed as dependency

### Agent Workflow
1. **Planner Agent**: Uses browser MCP tools to navigate and explore, then creates markdown test plans
2. **Generator Agent**: Converts test plan markdown into `.spec.ts` files
3. **Healer Agent**: Runs tests and fixes failures automatically

## Key Files

- `playwright.config.ts` - Main Playwright configuration with baseURL and browser settings
- `tests/seed.spec.ts` - Template for generating new test code
- `.mcp.json` - MCP server configuration for Playwright integration
- `.claude/agents/*.md` - Agent definitions for test planning, generation, and healing
