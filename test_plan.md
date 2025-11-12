# QA Practice Website - Comprehensive Test Plan

## Application Overview

QA Practice (https://www.qa-practice.com/) is a testing platform designed to help testers develop manual and automated testing skills. The application provides a collection of web elements and UI components for practice testing, including:

- **Single UI Elements**: Various interactive components (inputs, buttons, checkboxes, selects, textareas)
- **Advanced Interactions**: Drag and drop, iframes, pop-ups, alerts
- **Dashboard Views**: Multiple dashboard variants (v1 and v2)
- **Navigation**: Menu-based navigation to different testing scenarios
- **Practice Environment**: Safe environment for testing various web element behaviors

## Test Scenarios

### 1. Homepage Navigation and Layout

**Seed:** `tests/seed.spec.ts`

#### 1.1 Verify Homepage Loads Successfully
**Steps:**
1. Navigate to https://www.qa-practice.com/
2. Wait for page to fully load

**Expected Results:**
- Page loads without errors
- Main navigation menu is visible
- Dashboard options are displayed
- Page title contains "QA Practice"

#### 1.2 Verify Main Navigation Menu
**Steps:**
1. Navigate to homepage
2. Identify main navigation sections
3. Hover over "Single UI Elements" menu item

**Expected Results:**
- Menu displays all submenu items (Inputs, Buttons, Checkboxes, Select, Text areas, Alerts, etc.)
- Menu items are clickable
- Hover effects work correctly

### 2. Text Input Testing

**Seed:** `tests/seed.spec.ts`

#### 2.1 Valid Text Input
**Steps:**
1. Navigate to Text Input page from menu
2. Locate the text input field
3. Type "Test Input 123" into the field
4. Submit or trigger validation if applicable

**Expected Results:**
- Text appears in the input field as typed
- Input accepts alphanumeric characters
- No errors displayed for valid input

#### 2.2 Empty Input Validation
**Steps:**
1. Navigate to Text Input page
2. Leave input field empty
3. Attempt to submit or validate

**Expected Results:**
- Appropriate validation message displayed if required
- Form prevents submission if validation exists
- Error message is clear and helpful

#### 2.3 Special Characters Input
**Steps:**
1. Navigate to Text Input page
2. Enter special characters: !@#$%^&*()
3. Submit or validate input

**Expected Results:**
- System handles special characters appropriately
- Either accepts or provides clear rejection message
- No application crashes or errors

### 3. Button Interaction Testing

**Seed:** `tests/seed.spec.ts`

#### 3.1 Simple Button Click
**Steps:**
1. Navigate to Buttons page
2. Locate primary action button
3. Click the button
4. Observe response

**Expected Results:**
- Button click is registered
- Visual feedback provided (hover, active states)
- Expected action occurs (message, navigation, etc.)

#### 3.2 Button States
**Steps:**
1. Navigate to Buttons page
2. Check button before interaction
3. Hover over button
4. Click and hold button
5. Release button

**Expected Results:**
- Default state displays correctly
- Hover state shows visual change
- Active/pressed state is visible
- All state transitions work smoothly

### 4. Checkbox Functionality

**Seed:** `tests/seed.spec.ts`

#### 4.1 Single Checkbox Toggle
**Steps:**
1. Navigate to Checkboxes page
2. Locate a checkbox (should be unchecked initially)
3. Click to check the box
4. Click again to uncheck

**Expected Results:**
- Checkbox starts unchecked
- First click checks the box with visual confirmation
- Second click unchecks the box
- State persists during page session

#### 4.2 Multiple Checkbox Selection
**Steps:**
1. Navigate to Checkboxes page
2. If multiple checkboxes present, select first checkbox
3. Select second checkbox
4. Select third checkbox

**Expected Results:**
- Multiple checkboxes can be selected simultaneously
- Each checkbox maintains independent state
- No interference between checkbox selections

### 5. Select Dropdown Testing

**Seed:** `tests/seed.spec.ts`

#### 5.1 Select Dropdown Option
**Steps:**
1. Navigate to Select dropdown page
2. Click on the select dropdown
3. View available options
4. Select an option from the list

**Expected Results:**
- Dropdown opens on click
- All options are visible and readable
- Selected option displays in the dropdown field
- Dropdown closes after selection

#### 5.2 Dropdown Navigation with Keyboard
**Steps:**
1. Navigate to Select dropdown page
2. Tab to focus on dropdown
3. Press Enter or Space to open
4. Use arrow keys to navigate options
5. Press Enter to select

**Expected Results:**
- Dropdown receives keyboard focus
- Opens with Enter/Space key
- Arrow keys navigate through options
- Enter key selects highlighted option
- Tab key moves to next element

### 6. Text Area Functionality

**Seed:** `tests/seed.spec.ts`

#### 6.1 Multi-line Text Input
**Steps:**
1. Navigate to Text Areas page
2. Click in text area field
3. Type multiple lines of text (press Enter between lines)
4. Type at least 3-4 lines

**Expected Results:**
- Text area accepts multi-line input
- Line breaks are preserved
- Text area expands or scrolls as needed
- All entered text is visible

#### 6.2 Text Area Character Limit
**Steps:**
1. Navigate to Text Areas page
2. Type a long string of text
3. Continue typing beyond any character limit if present

**Expected Results:**
- If character limit exists, it's enforced
- Counter displays remaining characters (if applicable)
- Cannot exceed maximum character count
- Visual indication of limit reached

### 7. Drag and Drop Interaction

**Seed:** `tests/seed.spec.ts`

#### 7.1 Basic Drag and Drop
**Steps:**
1. Navigate to Drag and Drop page
2. Locate draggable element
3. Click and hold the element
4. Drag element to the drop zone
5. Release mouse button

**Expected Results:**
- Element shows it's draggable (cursor changes)
- Element follows mouse cursor during drag
- Drop zone highlights when element hovers over it
- Element stays in drop zone after release
- Success message or confirmation appears

#### 7.2 Invalid Drop Target
**Steps:**
1. Navigate to Drag and Drop page
2. Pick up draggable element
3. Attempt to drop in invalid area (outside drop zone)
4. Release element

**Expected Results:**
- Element returns to original position
- No error messages
- Drop zones do not accept invalid drops
- Visual feedback indicates invalid drop area

### 8. Alert Handling

**Seed:** `tests/seed.spec.ts`

#### 8.1 Trigger Alert Dialog
**Steps:**
1. Navigate to Alerts page
2. Click button to trigger alert
3. Observe alert dialog

**Expected Results:**
- Alert dialog appears
- Alert contains expected message
- Alert can be dismissed with OK button
- Page remains functional after alert

### 9. Dashboard Navigation

**Seed:** `tests/seed.spec.ts`

#### 9.1 Access Dashboard v1
**Steps:**
1. Navigate to homepage
2. Click on "Dashboard v1" link
3. Wait for page load

**Expected Results:**
- Dashboard v1 page loads successfully
- Dashboard contains relevant content
- Navigation remains functional

#### 9.2 Access Dashboard v2
**Steps:**
1. Navigate to homepage
2. Click on "Dashboard v2" link
3. Wait for page load

**Expected Results:**
- Dashboard v2 page loads successfully
- Dashboard displays different content from v1
- All dashboard features work correctly

### 10. Pop-up Window Testing

**Seed:** `tests/seed.spec.ts`

#### 10.1 Open Pop-up Window
**Steps:**
1. Navigate to Pop-up page
2. Click button to trigger pop-up
3. Verify pop-up opens

**Expected Results:**
- New window/tab opens
- Pop-up contains expected content
- Can interact with pop-up window
- Parent window remains accessible

## Test Coverage Summary

This test plan covers:
- **Navigation**: Homepage, menu navigation, dashboard access
- **Form Elements**: Text inputs, checkboxes, select dropdowns, text areas
- **Interactive Elements**: Buttons, drag and drop
- **Advanced Features**: Alerts, pop-ups, iframes
- **User Flows**: Complete workflows for each UI component type
- **Edge Cases**: Empty inputs, invalid operations, keyboard navigation

## Assumptions

- Tests assume a fresh browser session with no cached data
- Tests should be run against https://www.qa-practice.com/
- Each test scenario is independent and can run in any order
- Browser is configured to allow pop-ups and alerts

## Success Criteria

- All test scenarios pass without errors
- UI elements respond as expected
- No console errors or warnings
- Proper error handling for invalid inputs
- Smooth user experience across all interactions
