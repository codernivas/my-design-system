
# Nivas Design System

A reusable HTML and SCSS design system with responsive UI styles and three themes.

## Features

- Light theme
- Dark theme
- Dune theme
- Buttons
- Input fields
- Dropdowns
- Cards
- Tables
- Modal styling
- Responsive design
- CSS custom properties
- SCSS source files

## Installation

```bash
npm install nivas-design-system
```

## React Usage

Import the compiled CSS in your React application:

```tsx
import "nivas-design-system/css";
```

Use the provided CSS classes:

```tsx
function App() {
  return (
    <div data-theme="light">
      <h1 className="ds-heading">My Application</h1>

      <button className="ds-btn ds-btn--primary">
        Submit
      </button>

      <div className="ds-card">
        <div className="ds-card__header">
          <h2 className="ds-card__title">
            Sample Card
          </h2>
        </div>

        <div className="ds-card__body">
          Welcome to the design system.
        </div>
      </div>
    </div>
  );
}

export default App;
```

## Available Themes

Set the `data-theme` attribute to change the theme:

```html
<div data-theme="light">Light Theme</div>
<div data-theme="dark">Dark Theme</div>
<div data-theme="dune">Dune Theme</div>
```

## Available CSS Imports

Compiled CSS:

```tsx
import "nivas-design-system/css";
```

SCSS source:

```scss
@use "nivas-design-system/scss";
```

## Development

Build the design system:

```bash
npm install
npm run build
```

Watch for SCSS changes:

```bash
npm run watch
```

## License

MIT
