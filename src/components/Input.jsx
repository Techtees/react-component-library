import React, { forwardRef } from 'react';
import styled, { css } from 'styled-components';
import PropTypes from 'prop-types';

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  width: ${({ fullWidth }) => (fullWidth ? '100%' : 'auto')};
`;

const StyledLabel = styled.label`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.sizes.body2};
  font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const InputContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`;

// Input states
const inputStates = {
  default: css`
    border: 1px solid ${({ theme }) => theme.colors.border};
    
    &:hover:not(:disabled) {
      border-color: ${({ theme }) => theme.colors.text.secondary};
    }
    
    &:focus {
      border-color: ${({ theme }) => theme.colors.primary};
      box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.primary}33;
    }
  `,
  success: css`
    border: 1px solid ${({ theme }) => theme.colors.success};
    
    &:focus {
      box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.success}33;
    }
  `,
  error: css`
    border: 1px solid ${({ theme }) => theme.colors.error};
    
    &:focus {
      box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.error}33;
    }
  `,
};

// Input sizes
const inputSizes = {
  small: css`
    padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
    font-size: ${({ theme }) => theme.typography.sizes.body2};
  `,
  medium: css`
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.typography.sizes.body1};
  `,
  large: css`
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
    font-size: ${({ theme }) => theme.typography.sizes.h6};
  `,
};

const StyledInput = styled.input`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text.primary};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  width: 100%;
  outline: none;
  transition: ${({ theme }) => theme.transitions.default};
  
  // Apply state styles
  ${({ status }) => inputStates[status || 'default']}
  
  // Apply size styles
  ${({ size }) => inputSizes[size]}
  
  // Handle disabled state
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: ${({ theme }) => theme.colors.surface};
  }
  
  // Left icon padding
  ${({ hasLeftIcon }) =>
    hasLeftIcon &&
    css`
      padding-left: 2.5rem;
    `}
  
  // Right icon padding
  ${({ hasRightIcon }) =>
    hasRightIcon &&
    css`
      padding-right: 2.5rem;
    `}
`;

const IconContainer = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 0.75rem;
  color: ${({ theme }) => theme.colors.text.secondary};
  
  ${({ position }) =>
    position === 'left'
      ? css`
          left: 0;
        `
      : css`
          right: 0;
        `}
`;

const HelperText = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.sizes.caption};
  margin-top: ${({ theme }) => theme.spacing.xs};
  color: ${({ status, theme }) => {
    if (status === 'error') return theme.colors.error;
    if (status === 'success') return theme.colors.success;
    return theme.colors.text.secondary;
  }};
`;

const Input = forwardRef(
  (
    {
      id,
      name,
      type = 'text',
      label,
      placeholder,
      value,
      onChange,
      onBlur,
      onFocus,
      disabled = false,
      required = false,
      fullWidth = true,
      status,
      helperText,
      leftIcon,
      rightIcon,
      size = 'medium',
      className,
      ...props
    },
    ref
  ) => {
    const hasLeftIcon = !!leftIcon;
    const hasRightIcon = !!rightIcon;
    const inputId = id || name;

    return (
      <InputWrapper fullWidth={fullWidth} className={className}>
        {label && (
          <StyledLabel htmlFor={inputId}>
            {label} {required && <span style={{ color: 'red' }}>*</span>}
          </StyledLabel>
        )}
        
        <InputContainer>
          {hasLeftIcon && <IconContainer position="left">{leftIcon}</IconContainer>}
          
          <StyledInput
            id={inputId}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            status={status}
            size={size}
            hasLeftIcon={hasLeftIcon}
            hasRightIcon={hasRightIcon}
            ref={ref}
            {...props}
          />
          
          {hasRightIcon && <IconContainer position="right">{rightIcon}</IconContainer>}
        </InputContainer>
        
        {helperText && <HelperText status={status}>{helperText}</HelperText>}
      </InputWrapper>
    );
  }
);

Input.displayName = 'Input';

Input.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  type: PropTypes.string,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  fullWidth: PropTypes.bool,
  status: PropTypes.oneOf(['default', 'error', 'success']),
  helperText: PropTypes.string,
  leftIcon: PropTypes.node,
  rightIcon: PropTypes.node,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  className: PropTypes.string,
};

export default Input;