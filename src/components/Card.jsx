import React from 'react';
import styled, { css } from 'styled-components';
import PropTypes from 'prop-types';

// Define card variants
const variants = {
  elevated: css`
    box-shadow: ${({ theme }) => theme.shadows.md};
  `,
  outlined: css`
    border: 1px solid ${({ theme }) => theme.colors.border};
    box-shadow: none;
  `,
  filled: css`
    background-color: ${({ theme }) => theme.colors.surface};
  `,
};

const StyledCard = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  transition: ${({ theme }) => theme.transitions.default};
  width: ${({ fullWidth }) => (fullWidth ? '100%' : 'auto')};
  height: ${({ fullHeight }) => (fullHeight ? '100%' : 'auto')};
  
  ${({ variant, theme }) => variants[variant]}
  
  &:hover {
    ${({ interactive, variant, theme }) =>
      interactive &&
      css`
        transform: translateY(-4px);
        ${variant === 'elevated' ? `box-shadow: ${theme.shadows.lg};` : ''}
      `}
  }
`;

const CardHeader = styled.div`
  padding: ${({ theme, noPadding }) =>
    noPadding ? '0' : `${theme.spacing.md} ${theme.spacing.lg}`};
  border-bottom: ${({ divider, theme }) =>
    divider ? `1px solid ${theme.colors.border}` : 'none'};
`;

const CardBody = styled.div`
  padding: ${({ theme, noPadding }) =>
    noPadding ? '0' : `${theme.spacing.md} ${theme.spacing.lg}`};
`;

const CardFooter = styled.div`
  padding: ${({ theme, noPadding }) =>
    noPadding ? '0' : `${theme.spacing.md} ${theme.spacing.lg}`};
  border-top: ${({ divider, theme }) =>
    divider ? `1px solid ${theme.colors.border}` : 'none'};
`;

const Card = ({
  children,
  variant = 'elevated',
  interactive = false,
  fullWidth = false,
  fullHeight = false,
  className,
  ...props
}) => {
  return (
    <StyledCard
      variant={variant}
      interactive={interactive}
      fullWidth={fullWidth}
      fullHeight={fullHeight}
      className={className}
      {...props}
    >
      {children}
    </StyledCard>
  );
};

// Compound components
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

Card.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['elevated', 'outlined', 'filled']),
  interactive: PropTypes.bool,
  fullWidth: PropTypes.bool,
  fullHeight: PropTypes.bool,
  className: PropTypes.string,
};

CardHeader.propTypes = {
  children: PropTypes.node.isRequired,
  divider: PropTypes.bool,
  noPadding: PropTypes.bool,
};

CardBody.propTypes = {
  children: PropTypes.node.isRequired,
  noPadding: PropTypes.bool,
};

CardFooter.propTypes = {
  children: PropTypes.node.isRequired,
  divider: PropTypes.bool,
  noPadding: PropTypes.bool,
};

export default Card;