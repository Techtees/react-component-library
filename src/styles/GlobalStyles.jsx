import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* CSS Reset */
  *, *::before, *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
  }

  html, body {
    height: 100%;
  }

  body {
    font-family: ${({ theme }) => theme.typography.fontFamily};
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text.primary};
    line-height: ${({ theme }) => theme.typography.lineHeights.normal};
    -webkit-font-smoothing: antialiased;
    transition: background-color 0.2s ease-in-out;
  }

  img, picture, video, canvas, svg {
    display: block;
    max-width: 100%;
  }

  input, button, textarea, select {
    font: inherit;
  }

  p, h1, h2, h3, h4, h5, h6 {
    overflow-wrap: break-word;
  }

  h1 {
    font-size: ${({ theme }) => theme.typography.sizes.h1};
    line-height: ${({ theme }) => theme.typography.lineHeights.tight};
    font-weight: ${({ theme }) => theme.typography.fontWeights.bold};
  }

  h2 {
    font-size: ${({ theme }) => theme.typography.sizes.h2};
    line-height: ${({ theme }) => theme.typography.lineHeights.tight};
    font-weight: ${({ theme }) => theme.typography.fontWeights.bold};
  }

  h3 {
    font-size: ${({ theme }) => theme.typography.sizes.h3};
    line-height: ${({ theme }) => theme.typography.lineHeights.tight};
    font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  }

  h4 {
    font-size: ${({ theme }) => theme.typography.sizes.h4};
    line-height: ${({ theme }) => theme.typography.lineHeights.tight};
    font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  }

  h5 {
    font-size: ${({ theme }) => theme.typography.sizes.h5};
    line-height: ${({ theme }) => theme.typography.lineHeights.tight};
    font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
  }

  h6 {
    font-size: ${({ theme }) => theme.typography.sizes.h6};
    line-height: ${({ theme }) => theme.typography.lineHeights.tight};
    font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
  }

  p {
    font-size: ${({ theme }) => theme.typography.sizes.body1};
    line-height: ${({ theme }) => theme.typography.lineHeights.normal};
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }

  a {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: none;
    transition: color 0.2s ease-in-out;
    
    &:hover {
      text-decoration: underline;
    }
  }

  /* Remove the default focus outline and add a custom one */
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.surface};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.md};
    
    &:hover {
      background: ${({ theme }) => theme.colors.text.secondary};
    }
  }

  /* Transitions for dark mode */
  body[data-theme="dark"] {
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export default GlobalStyles;