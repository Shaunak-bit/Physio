import React from 'react';
import { ArrowRight } from 'lucide-react';
import { colors, fonts, spacing, breakpoints } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Button } from './Button';

/**
 * Full-width terracotta call-to-action band with white button.
 */
export function CTABanner({
  heading,
  description,
  primaryLabel = 'Book appointment',
  primaryTo = '/contact?type=appointment',
  secondaryLabel,
  secondaryTo,
}) {
  const isMobile = useMediaQuery(breakpoints.mobile);

  return (
    <section
      style={{
        backgroundColor: colors.accent,
        color: '#FFFFFF',
        padding: `${isMobile ? '52px' : '72px'} ${isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop}`,
      }}
    >
      <div
        style={{
          maxWidth: spacing.maxWidth,
          margin: '0 auto',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'flex-start' : 'center',
          justifyContent: 'space-between',
          gap: isMobile ? '24px' : '40px',
        }}
      >
        <div style={{ maxWidth: '640px' }}>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: isMobile ? '28px' : '36px',
              fontWeight: 500,
              lineHeight: 1.2,
              color: '#FFFFFF',
              marginBottom: '12px',
            }}
          >
            {heading}
          </h2>
          <p
            style={{
              fontSize: isMobile ? '16px' : '18px',
              lineHeight: 1.55,
              color: '#F7EBE5',
            }}
          >
            {description}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          <Button to={primaryTo} variant="white" size="lg">
            {primaryLabel}
            <ArrowRight size={17} aria-hidden="true" />
          </Button>
          {secondaryLabel && secondaryTo && (
            <Button to={secondaryTo} variant="outlineLight" size="lg">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
