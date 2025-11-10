import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import PropTypes from 'prop-types';

const SwitchWrapper = styled.div`
  display: inline-flex;
  align-items: center;
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`;

const SwitchTrack = styled.div`
  position: relative;
  display: inline-block;
  width: ${({ size }) => (size === 'small' ? '32px' : size === 'large' ? '52px' : '44px')};
  height: ${({ size }) => (size === 'small' ? '16px' : size === 'large' ? '26px' : '22px')};
  background-color: ${({ checked, theme, color }) =>
    checked ? theme.colors[color] : theme.colors.border};
  border-radius: 999px;
  transition: ${({ theme }) => theme.transitions.default};
  
  &:before {
    content: '';
    position: absolute;
    left: 2px;
    bottom: 2px;
    height: ${({ size }) => (size === 'small' ? '12px' : size === 'large' ? '22px' : '18px')};
    width: ${({ size }) => (size === 'small' ? '12px' : size === 'large' ? '22px' : '18px')};
    background-color: white;
    border-radius: 50%;
    transition: ${({ theme }) => theme.transitions.default};
    transform: ${({ checked, size }) =>
      checked
        ? size === 'small'
          ? 'translateX(16px)'
          : size === 'large'
          ? 'translateX(26px)'
          : 'translateX(22px)'
        : 'translateX(0)'};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
`;

const HiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`;

const LabelText = styled.span`
  margin-left: ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme, size }) =>
    size === 'small'
      ? theme.typography.sizes.caption
      : size === 'large'
      ? theme.typography.sizes.body1
      : theme.typography.sizes.body2};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const Switch = ({
  checked: controlledChecked,
  defaultChecked,
  onChange,
  disabled = false,
  label,
  size = 'medium',
  color = 'primary',
  id,
  name,
  className,
  ...props
}) => {
  const isControlled = controlledChecked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked || false);
  
  const checked = isControlled ? controlledChecked : internalChecked;
  const uniqueId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;
  
  const handleChange = (event) => {
    if (disabled) return;
    
    if (!isControlled) {
      setInternalChecked(event.target.checked);
    }
    
    if (onChange) {
      onChange(event);
    }
  };

  return (
    <SwitchWrapper className={className}>
      <Label htmlFor={uniqueId} disabled={disabled}>
        <HiddenInput
          type="checkbox"
          id={uniqueId}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          name={name}
          {...props}
        />
        <SwitchTrack checked={checked} size={size} color={color} />
        {label && <LabelText size={size}>{label}</LabelText>}
      </Label>
    </SwitchWrapper>
  );
};

Switch.propTypes = {
  checked: PropTypes.bool,
  defaultChecked: PropTypes.bool,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  label: PropTypes.node,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  color: PropTypes.oneOf(['primary', 'secondary', 'success', 'error', 'warning', 'info']),
  id: PropTypes.string,
  name: PropTypes.string,
  className: PropTypes.string,
};

export default Switch;