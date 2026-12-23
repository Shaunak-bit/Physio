import React from 'react';
import { colors, fonts, breakpoints } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';

/**
 * Left-aligned section heading with optional small uppercase eyebrow
 * and short supporting description.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  maxWidth = '640px',
  style,
}) {
  const isMobile = useMediaQuery(breakpoints.mobile);

  return (
    <div style={{ maxWidth, marginBottom: isMobile ? '32px' : '48px', ...style }}>
      {eyebrow && (
        <p
          style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: light ? colors.textOnDarkMuted : colors.accent,
            marginBottom: '12px',
          }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        style={{
          fontFamily: fonts.heading,
          fontSize: isMobile ? '28px' : '38px',
          fontWeight: 500,
          lineHeight: 1.18,
          letterSpacing: '-0.015em',
          color: light ? colors.textOnDark : colors.primary,
          marginBottom: description ? '14px' : 0,
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            fontSize: isMobile ? '16px' : '18px',
            lineHeight: 1.6,
            color: light ? colors.textOnDarkMuted : colors.textMuted,
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
