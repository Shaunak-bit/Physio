import React from 'react';
import { ArrowRight } from 'lucide-react';
import { colors, fonts, transitions } from '../styles/theme';
import { useHover } from '../hooks/useHover';

/**
 * Single row in the numbered services list on the Home page.
 * Shifts slightly right on hover/focus and shows a subtle arrow.
 */
export function ServiceCard({ service, isActive = false, onSelect, showBottomBorder = true }) {
  const [isHovered, hoverProps] = useHover();
  const highlighted = isHovered || isActive;

  return (
    <button
      type="button"
      onClick={onSelect}
      style={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '44px 1fr auto',
        gap: '16px',
        alignItems: 'baseline',
        textAlign: 'left',
        background: 'transparent',
        border: 'none',
        borderTop: `1px solid ${colors.border}`,
        borderBottom: showBottomBorder ? `1px solid ${colors.border}` : 'none',
        padding: '22px 4px',
        cursor: 'pointer',
        transform: isHovered ? 'translateX(6px)' : 'translateX(0)',
        transition: transitions.fast,
      }}
      {...hoverProps}
    >
      <span
        style={{
          fontFamily: fonts.heading,
          fontSize: '16px',
          fontWeight: 500,
          color: highlighted ? colors.accent : colors.textMuted,
          transition: transitions.fast,
        }}
      >
        {service.number}
      </span>

      <div>
        <h3
          style={{
            fontFamily: fonts.heading,
            fontSize: '21px',
            fontWeight: 500,
            lineHeight: 1.3,
            color: highlighted ? colors.primary : colors.text,
            marginBottom: '6px',
            transition: transitions.fast,
          }}
        >
          {service.title}
        </h3>
        <p
          style={{
            fontSize: '16px',
            lineHeight: 1.55,
            color: colors.textMuted,
            marginBottom: '6px',
          }}
        >
          {service.shortDescription}
        </p>
        <span
          style={{
            fontSize: '14px',
            color: colors.primary,
            fontWeight: 600,
          }}
        >
          {service.duration}
        </span>
      </div>

      <ArrowRight
        size={18}
        aria-hidden="true"
        style={{
          alignSelf: 'center',
          color: highlighted ? colors.accent : colors.borderStrong,
          transform: isHovered ? 'translateX(3px)' : 'translateX(0)',
          transition: transitions.fast,
          flexShrink: 0,
        }}
      />
    </button>
  );
}
