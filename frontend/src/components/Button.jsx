import React from 'react';
import { Link } from 'react-router-dom';
import { colors, radii, transitions } from '../styles/theme';
import { useHover } from '../hooks/useHover';

/**
 * Reusable button/link component with 6px radius and hover/focus states.
 * Renders a React Router Link when `to` is provided, an <a> for `href`,
 * or a standard <button> otherwise.
 */
export function Button({
  children,
  to,
  state,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  onClick,
  style,
  ariaLabel,
}) {
  const [isHovered, hoverProps] = useHover();

  const sizeStyles = {
    sm: { padding: '9px 18px', fontSize: '15px' },
    md: { padding: '13px 26px', fontSize: '16px' },
    lg: { padding: '15px 30px', fontSize: '17px' },
  };

  const variantStyles = {
    primary: {
      backgroundColor: isHovered ? colors.accentDark : colors.accent,
      color: '#FFFFFF',
      border: `1.5px solid ${isHovered ? colors.accentDark : colors.accent}`,
    },
    secondary: {
      backgroundColor: isHovered ? colors.primary : 'transparent',
      color: isHovered ? colors.textOnDark : colors.primary,
      border: `1.5px solid ${colors.primary}`,
    },
    white: {
      backgroundColor: isHovered ? colors.bgAlt : '#FFFFFF',
      color: colors.primary,
      border: `1.5px solid ${isHovered ? colors.bgAlt : '#FFFFFF'}`,
    },
    outlineLight: {
      backgroundColor: isHovered ? colors.textOnDark : 'transparent',
      color: isHovered ? colors.primary : colors.textOnDark,
      border: `1.5px solid ${colors.textOnDark}`,
    },
  };

  const combinedStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: fullWidth ? '100%' : 'auto',
    borderRadius: radii.button,
    fontWeight: 600,
    lineHeight: 1.2,
    textDecoration: 'none',
    cursor: 'pointer',
    transition: transitions.fast,
    whiteSpace: 'nowrap',
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...style,
  };

  if (to) {
    return (
      <Link
        to={to}
        state={state}
        onClick={onClick}
        aria-label={ariaLabel}
        style={combinedStyle}
        {...hoverProps}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        style={combinedStyle}
        {...hoverProps}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      style={combinedStyle}
      {...hoverProps}
    >
      {children}
    </button>
  );
}
