import React from 'react';
import { colors, fonts, radii, breakpoints } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';

/**
 * Editorial quote block for patient stories.
 * Supports a larger `featured` variant beside two compact quotes.
 */
export function TestimonialCard({ testimonial, featured = false }) {
  const isMobile = useMediaQuery(breakpoints.mobile);

  return (
    <figure
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: featured ? '28px' : '20px',
        padding: featured
          ? isMobile
            ? '28px 24px'
            : '40px'
          : isMobile
            ? '24px'
            : '28px',
        backgroundColor: featured ? colors.surface : colors.bg,
        border: `1px solid ${colors.border}`,
        borderLeft: featured ? `4px solid ${colors.accent}` : `1px solid ${colors.border}`,
        borderRadius: radii.card,
        height: '100%',
      }}
    >
      <blockquote
        style={{
          fontFamily: featured ? fonts.heading : fonts.body,
          fontSize: featured ? (isMobile ? '22px' : '27px') : '17px',
          fontWeight: featured ? 400 : 400,
          lineHeight: featured ? 1.42 : 1.6,
          color: featured ? colors.primary : colors.text,
          fontStyle: featured ? 'italic' : 'normal',
        }}
      >
        “{testimonial.quote}”
      </blockquote>

      <figcaption
        style={{
          paddingTop: '14px',
          borderTop: `1px solid ${colors.border}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}
      >
        <span
          style={{
            fontWeight: 700,
            fontSize: '15px',
            color: colors.text,
          }}
        >
          {testimonial.name}
        </span>
        <span
          style={{
            fontSize: '14px',
            color: colors.textMuted,
          }}
        >
          {testimonial.context}
        </span>
      </figcaption>
    </figure>
  );
}
