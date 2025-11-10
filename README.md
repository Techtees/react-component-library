# React UI Component Library

![React](https://img.shields.io/badge/React-18.x-blue)
![Styled Components](https://img.shields.io/badge/styled--components-6.x-purple)
![License](https://img.shields.io/badge/license-MIT-green)

A modern, highly customizable UI component library for React applications built with styled-components. This library provides a comprehensive set of accessible, responsive components that follow best practices in component design.

<p align="center">
  <img src="https://via.placeholder.com/800x400?text=React+Component+Library" alt="Component Library Demo" width="800" />
</p>

## ✨ Features

- **🎨 Themeable Design System**: Built-in light and dark mode with extensive theming capabilities
- **📱 Responsive Components**: All components adapt seamlessly to different screen sizes
- **♿ Accessibility-First**: WCAG 2.1 AA compliant components with proper ARIA attributes
- **🧩 Modern React Patterns**: Leverages React hooks, compound components, and context API
- **🔍 TypeScript Support**: Full TypeScript definitions for all components
- **🚀 Easy Integration**: Works with any React 17+ project
- **📚 Comprehensive Documentation**: Detailed examples and API references
- **🔄 Controlled & Uncontrolled Modes**: Components support both modes for maximum flexibility

## 📦 Installation

```bash
# Using npm
npm install @yourusername/react-component-library

# Using yarn
yarn add @yourusername/react-component-library

# Using pnpm
pnpm add @yourusername/react-component-library
```

## 🚀 Quick Start

Wrap your application with the `ThemeProvider` and start using the components:

```jsx
import React from 'react';
import { ThemeProvider, GlobalStyles, Button, Card } from '@yourusername/react-component-library';

function App() {
  return (
    <ThemeProvider>
      {/* GlobalStyles applies reset CSS and base styling */}
      <GlobalStyles />
      
      <div className="app">
        <h1>My Awesome App</h1>
        <Card>
          <Card.Header>
            <h2>Welcome!</h2>
          </Card.Header>
          <Card.Body>
            <p>This app uses a beautiful component library.</p>
          </Card.Body>
          <Card.Footer>
            <Button>Get Started</Button>
          </Card.Footer>
        </Card>
      </div>
    </ThemeProvider>
  );
}

export default App;
```

## 🎨 Theming

The library includes a powerful theming system that allows for complete customization of all components.

### Using the Default Themes

```jsx
import { ThemeProvider, darkTheme, lightTheme } from '@yourusername/react-component-library';
import { useState } from 'react';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

### Creating Custom Themes

You can extend the base themes to create custom branding:

```jsx
import { ThemeProvider, lightTheme } from '@yourusername/react-component-library';

// Create custom theme by extending the base theme
const customTheme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    primary: '#0055FF',
    secondary: '#6C5CE7',
  },
  borderRadius: {
    ...lightTheme.borderRadius,
    md: '8px',
  },
};

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

## 📋 Available Components

### Button

A versatile button component with multiple variants, sizes, and states.

```jsx
// Button variants
<Button>Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="ghost">Ghost Button</Button>
<Button variant="success">Success Button</Button>
<Button variant="error">Error Button</Button>

// Button sizes
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>

// Button with icons
<Button leftIcon={<SearchIcon />}>Search</Button>
<Button rightIcon={<ArrowIcon />}>Next</Button>

// Full width button
<Button fullWidth>Full Width Button</Button>

// Disabled state
<Button disabled>Disabled Button</Button>
```

### Input

Form input component with validation states, helper text, and icon support.

```jsx
// Basic input
<Input 
  label="Username" 
  placeholder="Enter your username"
  onChange={(e) => setValue(e.target.value)} 
/>

// Input with validation states
<Input 
  label="Email" 
  type="email" 
  status="success" 
  helperText="Email looks good!"
/>

<Input 
  label="Password" 
  type="password" 
  status="error" 
  helperText="Password must be at least 8 characters"
/>

// Input with icons
<Input
  label="Search"
  leftIcon={<SearchIcon />}
  placeholder="Search for anything..."
/>

// Required input
<Input
  label="Full Name"
  required
  placeholder="John Doe"
/>

// Disabled input
<Input
  label="Disabled Field"
  disabled
  defaultValue="Cannot edit this"
/>

// Different sizes
<Input size="small" label="Small Input" />
<Input size="medium" label="Medium Input" />
<Input size="large" label="Large Input" />
```

### Card

Flexible card component with header, body, and footer sections.

```jsx
// Basic card
<Card>
  <Card.Body>
    <p>This is a simple card with only body content.</p>
  </Card.Body>
</Card>

// Card with header and footer
<Card>
  <Card.Header>
    <h3>Card Title</h3>
  </Card.Header>
  <Card.Body>
    <p>Card content goes here.</p>
  </Card.Body>
  <Card.Footer>
    <Button variant="ghost">Cancel</Button>
    <Button>Submit</Button>
  </Card.Footer>
</Card>

// Card variants
<Card variant="elevated">Elevated Card with shadow</Card>
<Card variant="outlined">Outlined Card with border</Card>
<Card variant="filled">Filled Card with background</Card>

// Interactive card
<Card interactive onClick={() => console.log('Card clicked')}>
  <Card.Body>
    <p>Click this card! It has a hover effect.</p>
  </Card.Body>
</Card>

// Full width card
<Card fullWidth>
  <Card.Body>
    <p>This card takes up the full width of its container.</p>
  </Card.Body>
</Card>
```

### Switch

Toggle switch component with multiple sizes and colors.

```jsx
// Basic switch
<Switch label="Enable notifications" />

// Controlled switch
const [checked, setChecked] = useState(false);
<Switch 
  label="Dark Mode" 
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>

// Switch sizes
<Switch size="small" label="Small Switch" />
<Switch size="medium" label="Medium Switch" />
<Switch size="large" label="Large Switch" />

// Switch colors
<Switch color="primary" label="Primary Color" />
<Switch color="secondary" label="Secondary Color" />
<Switch color="success" label="Success Color" />
<Switch color="error" label="Error Color" />

// Disabled state
<Switch disabled label="Disabled Switch" />
<Switch disabled checked label="Disabled Checked Switch" />
```

## 📐 Component API Reference

### Button

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'success' \| 'error'` | `'primary'` | Button style variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `disabled` | `boolean` | `false` | Disables the button |
| `fullWidth` | `boolean` | `false` | Makes button take full width of parent |
| `leftIcon` | `React.ReactNode` | `undefined` | Icon to show on the left side |
| `rightIcon` | `React.ReactNode` | `undefined` | Icon to show on the right side |
| `onClick` | `(event: React.MouseEvent) => void` | `undefined` | Click handler |
| `children` | `React.ReactNode` | Required | Button content |

### Input

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `string` | `'text'` | HTML input type attribute |
| `label` | `string` | `undefined` | Input label text |
| `placeholder` | `string` | `undefined` | Input placeholder text |
| `value` | `string \| number` | `undefined` | Controlled input value |
| `defaultValue` | `string \| number` | `undefined` | Default input value (uncontrolled) |
| `onChange` | `(event: React.ChangeEvent<HTMLInputElement>) => void` | `undefined` | Change handler |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | `undefined` | Blur handler |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | `undefined` | Focus handler |
| `disabled` | `boolean` | `false` | Disables the input |
| `required` | `boolean` | `false` | Makes input required |
| `fullWidth` | `boolean` | `true` | Makes input take full width of parent |
| `status` | `'default' \| 'error' \| 'success'` | `'default'` | Validation status |
| `helperText` | `string` | `undefined` | Helper text shown below input |
| `leftIcon` | `React.ReactNode` | `undefined` | Icon to show on the left side |
| `rightIcon` | `React.ReactNode` | `undefined` | Icon to show on the right side |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Input size |

### Card

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'elevated' \| 'outlined' \| 'filled'` | `'elevated'` | Card style variant |
| `interactive` | `boolean` | `false` | Makes card interactive with hover effects |
| `fullWidth` | `boolean` | `false` | Makes card take full width of parent |
| `fullHeight` | `boolean` | `false` | Makes card take full height of parent |
| `onClick` | `(event: React.MouseEvent) => void` | `undefined` | Click handler for interactive cards |
| `children` | `React.ReactNode` | Required | Card content (typically Card.Header, Card.Body, Card.Footer) |

### Card.Header

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `divider` | `boolean` | `false` | Shows a divider line below header |
| `noPadding` | `boolean` | `false` | Removes default padding |
| `children` | `React.ReactNode` | Required | Header content |

### Card.Body

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `noPadding` | `boolean` | `false` | Removes default padding |
| `children` | `React.ReactNode` | Required | Body content |

### Card.Footer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `divider` | `boolean` | `false` | Shows a divider line above footer |
| `noPadding` | `boolean` | `false` | Removes default padding |
| `children` | `React.ReactNode` | Required | Footer content |

### Switch

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | `undefined` | Controlled checked state |
| `defaultChecked` | `boolean` | `false` | Default checked state (uncontrolled) |
| `onChange` | `(event: React.ChangeEvent<HTMLInputElement>) => void` | `undefined` | Change handler |
| `disabled` | `boolean` | `false` | Disables the switch |
| `label` | `React.ReactNode` | `undefined` | Switch label |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Switch size |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'error' \| 'warning' \| 'info'` | `'primary'` | Switch color |
| `name` | `string` | `undefined` | Input name attribute |
| `id` | `string` | auto-generated | Input id attribute |

### ThemeProvider

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `theme` | `object` | `lightTheme` | Custom theme object |
| `children` | `React.ReactNode` | Required | Application content |

## 🧰 Theme Structure

The theme object structure that can be customized:

```javascript
{
  colors: {
    primary: '#3366FF',
    secondary: '#6C5DD3',
    success: '#3DD598',
    warning: '#FFAD0F',
    error: '#FF5C5C',
    info: '#3EC9E5',
    background: '#FFFFFF',
    surface: '#F7F9FC',
    border: '#E4E9F2',
    text: {
      primary: '#222B45',
      secondary: '#8F9BB3',
      disabled: '#C5CEE0'
    }
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    fontWeights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700
    },
    sizes: {
      h1: '2.5rem',
      h2: '2rem',
      h3: '1.75rem',
      h4: '1.5rem',
      h5: '1.25rem',
      h6: '1rem',
      body1: '1rem',
      body2: '0.875rem',
      caption: '0.75rem'
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.8
    }
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem'
  },
  borderRadius: {
    xs: '2px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    xxl: '24px',
    round: '50%'
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
  },
  transitions: {
    default: 'all 0.2s ease-in-out',
    slow: 'all 0.3s ease-in-out',
    fast: 'all 0.1s ease-in-out'
  }
}
```

## 🌐 Browser Support

The library supports all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## ⚙️ Development

Want to contribute or customize the library? Follow these steps:

```bash
# Clone the repository
git clone https://github.com/yourusername/react-component-library.git

# Navigate to the project directory
cd react-component-library

# Install dependencies
npm install

# Start the development server
npm run dev

# Build the library
npm run build
```

## 📊 Performance Considerations

- All components are tree-shakeable
- Bundle size optimized (< 30KB gzipped)
- No unnecessary re-renders
- Lazy-loaded internal components
- Memoized event handlers

## 🚧 Roadmap

Future components and features planned:

- [ ] Modal and Dialog components
- [ ] Dropdown and Select components
- [ ] Form validation system
- [ ] Tabs component
- [ ] Toast notifications
- [ ] Tooltip component
- [ ] Date picker
- [ ] Skeleton loaders
- [ ] Animation utilities
- [ ] RTL support

## 🤝 Contributing

Contributions are always welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgements

- [Styled Components](https://styled-components.com/)
- [React](https://reactjs.org/)
- [Rollup](https://rollupjs.org/)
- [Babel](https://babeljs.io/)

---

<p align="center">Made with ❤️ by Taiwo Oyediran</p>
