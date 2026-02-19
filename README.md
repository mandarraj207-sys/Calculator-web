# Calculator Web App

## Overview
A simple web-based calculator built using HTML, CSS, and JavaScript.

This project supports basic arithmetic operations and includes ON/OFF, delete, and clear functionality.

## Features
- Addition, subtraction, multiplication, division
- Delete last input
- Clear current input
- ON/OFF toggle
- Responsive button layout using CSS Grid and Flexbox

## Tech Stack
- HTML (structure)
- CSS (layout and styling)
- JavaScript (logic and state handling)

## How It Works
The calculator maintains internal state using:
- `currentInput`
- `previousValue`
- `operator`

User interactions update state through event listeners attached to buttons using `data-*` attributes.

## Version 1
Initial implementation supporting two-number operations and basic UI.

## Future Improvements
- Handle division by zero properly
- Prevent multiple decimal inputs
- Support chained operations (e.g., 2 + 3 + 4)
- Add keyboard input support
- Improve UI feedback for active operators

## Learning Outcome
This project helped reinforce:
- DOM manipulation
- Event handling
- State management in JavaScript
- Separation of structure, styling, and logic

