# Experiment 5 — React Form Component

## Objective
Create a React form component that accepts user input, processes the data, and displays the results dynamically.

## Features
- ✅ Controlled components using `useState`
- ✅ Real-time field validation on blur & change
- ✅ Full form validation on submit
- ✅ Email format validation via regex
- ✅ Phone number validation (10-digit)
- ✅ Dynamic result display after submission
- ✅ Loading state simulation (async UX)
- ✅ Newsletter subscription checkbox
- ✅ Modern glassmorphism dark UI

## Project Structure
```
src/
├── index.js           # React entry point
├── index.css          # Global CSS variables & reset
├── App.js             # Root component with layout
├── App.css            # App-level styles & ambient effects
├── FormComponent.js   # Main form with state, validation, handlers
└── FormComponent.css  # Form & result card styles
public/
└── index.html         # HTML template with Google Fonts
```

## Setup & Run

### Prerequisites
- Node.js v16+ and npm installed

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Open in browser
# http://localhost:3000
```

## Key React Concepts Demonstrated

| Concept | Usage |
|---|---|
| `useState` | Form fields, errors, touched state, submitted flag |
| Controlled Inputs | Every `<input>`, `<select>`, `<textarea>` value bound to state |
| `onChange` | Updates state on every keystroke |
| `onBlur` | Marks field as "touched" to trigger validation |
| `onSubmit` | Validates all fields before showing results |
| Conditional Rendering | Shows form OR result card based on `submitted` state |
| Event Handling | Checkbox, text inputs, selects, form submission |

## Validation Rules
| Field | Rule |
|---|---|
| Full Name | Required, min 3 characters |
| Email | Required, valid email format |
| Phone | Required, exactly 10 digits |
| Age | Required, numeric, 1–120 |
| Gender | Required, select one |
| Department | Required, select one |
| Message | Required, min 10 characters |

## Conclusion
This experiment demonstrates building a fully controlled React form with real-time validation, error display, and dynamic result rendering — core skills for building interactive web applications.
