tools: ['playwright','claude code']

instructions:

# Project initial configuration
- ✅ In root directory create a new playwright project using `npm init playwright@latest`, accept all default.
- ✅ Install Playwright MCP, install Playwright Agents.

# Task 1 - COMPLETED
- ✅ Run claude /init
- ✅ Using playwright MCP explore https://www.qa-practice.com/
- ✅ Using playwright planner agent create a simple test plan to test the main functionalities of the website.
- ✅ Save the test plan as `test_plan.md` in the root directory.
- ✅ Create 1 simple initial test, you can use claude code, playwright agents, playwright mcp, codex and/or gemini-cli, if needed
- ✅ Updated this file playwright_tests_directives.prompt.md

## Task 1 Completion Summary

### What was completed:
1. **Playwright Project Setup**: Created project with playwright.config.ts, tests directory, and package.json scripts
2. **Playwright MCP Installed**: @playwright/mcp v0.0.46 installed
3. **Playwright Agents Installed**: Initialized with `npx playwright init-agents --loop=claude`
   - Created 3 agents: planner, generator, healer in `.claude/agents/`
   - Created MCP configuration in `.mcp.json`
   - Created seed test template in `tests/seed.spec.ts`
4. **CLAUDE.md Created**: Repository guide created via `/init` command
5. **Website Explored**: Analyzed https://www.qa-practice.com/ features and functionality
6. **Test Plan Created**: Comprehensive test plan saved to `test_plan.md` with 10 test scenarios covering:
   - Homepage navigation
   - Form elements (inputs, checkboxes, selects, textareas)
   - Interactive features (buttons, drag-and-drop, alerts)
   - Dashboard views and pop-ups
7. **Initial Test Created**: `tests/homepage.spec.ts` with 3 test cases:
   - Homepage loads successfully
   - Links are present and clickable
   - Navigation between pages works

### Files Created:
- `CLAUDE.md` - Repository guide
- `test_plan.md` - Comprehensive test plan
- `playwright.config.ts` - Playwright configuration
- `tests/homepage.spec.ts` - Initial test suite
- `tests/seed.spec.ts` - Template for new tests
- `.claude/agents/playwright-test-planner.md`
- `.claude/agents/playwright-test-generator.md`
- `.claude/agents/playwright-test-healer.md`
- `.mcp.json` - MCP server configuration

### Next Steps:
- Run tests: `npm test` or `npm run test:ui`
- Use Playwright agents for additional test creation
- Expand test coverage based on test_plan.md scenarios
