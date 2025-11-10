// Theme system with light and dark mode
const colors = {
  light: {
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
  dark: {
    primary: '#3366FF',
    secondary: '#6C5DD3',
    success: '#3DD598',
    warning: '#FFAD0F',
    error: '#FF5C5C', 
    info: '#3EC9E5',
    background: '#222B45',
    surface: '#192038',
    border: '#151A30',
    text: {
      primary: '#FFFFFF',
      secondary: '#8F9BB3', 
      disabled: '#4E5C78'
    }
  }
};

const typography = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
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
};

const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem'
};

const borderRadius = {
  xs: '2px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  xxl: '24px',
  round: '50%'
};

const shadows = {
  light: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
  },
  dark: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.2)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)'
  }
};

const transitions = {
  default: 'all 0.2s ease-in-out',
  slow: 'all 0.3s ease-in-out',
  fast: 'all 0.1s ease-in-out'
};

// Export theme objects
export const lightTheme = {
  colors: colors.light,
  typography,
  spacing,
  borderRadius,
  shadows: shadows.light,
  transitions
};

export const darkTheme = {
  colors: colors.dark,
  typography,
  spacing,
  borderRadius,
  shadows: shadows.dark,
  transitions
};

export default {
  light: lightTheme,
  dark: darkTheme
};