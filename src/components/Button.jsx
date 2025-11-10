import React from 'react';
import styled, { css } from 'styled-components';
import PropTypes from 'prop-types';

// Define button sizes
const sizes = {
  small: css`
    font-size: 0.875rem;
    padding: 0.5rem 0.75rem;
  `,
  medium: css`
    font-size: 1rem;
    padding: 0.75rem 1rem;
  `,
  large: css`
    font-size: 1.125rem;
    padding: 0.875rem 1.5rem;
  `,
};

// Define button variants
const variants = {
  // Primary button styling
  primary: css`
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primary}DD;
    }
    
    &:active:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primary}BB;
    }
  `,
  
  // Secondary button styling
  secondary: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.primary};
    border: 1px solid ${({ theme }) => theme.colors.primary};
    
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primary}11;
    }
    
    &:active:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primary}22;
    }
  `,
  
  // Ghost button styling (minimal)
  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.primary};
    border: none;
    
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primary}11;
    }
    
    &:active:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primary}22;
    }
  `,
  
  // Error button styling
  error: css`
    background-color: ${({ theme }) => theme.colors.error};
    color: white;
    border: 1px solid ${({ theme }) => theme.colors.error};
    
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.error}DD;
    }
    
    &:active:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.error}BB;
    }
  `,
  
  // Success button styling
  success: css`
    background-color: ${({ theme }) => theme.colors.success};
    color: white;
    border: 1px solid ${({ theme }) => theme.colors.success};
    
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.success}DD;
    }
    
    &:active:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.success}BB;
    }
  `,
};

// Styled button component
const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: ${({ theme }) => theme.transitions.default};
  cursor: pointer;
  outline: none;
  gap: 0.5rem;
  white-space: nowrap;
  
  // Apply size styles
  ${({ size }) => sizes[size]}
  
  // Apply variant styles
  ${({ variant }) => variants[variant]}
  
  // Fullwidth style
  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}
  
  // Disabled state
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  // Focus state - accessible focus ring
  &:focus-visible {
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.background},
                0 0 0 4px ${({ theme }) => theme.colors.primary};
  }
`;

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  type = 'button',
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  onClick,
  ...props
}) => {
  return (
    <StyledButton
      type={type}
      variant={variant}
      size={size}
      disabled={disabled}
      fullWidth={fullWidth}
      onClick={onClick}
      {...props}
    >
      {leftIcon && <span className="button-left-icon">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="button-right-icon">{rightIcon}</span>}
    </StyledButton>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost', 'error', 'success']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  disabled: PropTypes.bool,
  fullWidth: PropTypes.bool,
  leftIcon: PropTypes.node,
  rightIcon: PropTypes.node,
  onClick: PropTypes.func,
};

export default Button;