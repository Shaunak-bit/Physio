import React from 'react';
import { colors, fonts, radii, breakpoints, transitions } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';

/**
 * Displays a physiotherapist profile.
 * `layout="vertical"` is used in the Home grid.
 * `layout="horizontal"` is used for wider profile cards on the About page.
 */
export function ExpertCard({ expert, layout = 'vertical' }) {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isHorizontal = layout === 'horizontal' && !isMobile;

  return (
    <article
      style={{
        display: isHorizontal ? 'grid' : 'flex',
        flexDirection: isHorizontal ? undefined : 'column',
        gridTemplateColumns: isHorizontal ? '210px 1fr' : undefined,
        gap: isHorizontal ? '28px' : '16px',
        backgroundColor: isHorizontal ? colors.surface : 'transparent',
        border: isHorizontal ? `1px solid ${colors.border}` : 'none',
        borderRadius: isHorizontal ? radii.card : 0,
        padding: isHorizontal ? '20px' : 0,
        alignItems: isHorizontal ? 'start' : 'stretch',
        transition: transitions.base,
      }}
    >
      <div
        style={{
          width: '100%',
          aspectRatio: isHorizontal ? '4 / 5' : '3 / 4',
          overflow: 'hidden',
          borderRadius: radii.image,
          backgroundColor: colors.bgAlt,
          border: isHorizontal ? 'none' : `1px solid ${colors.border}`,
        }}
      >
        <img
          src={expert.image}
          alt={`${expert.name}, ${expert.speciality}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
          }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <h3
          style={{
            fontFamily: fonts.heading,
            fontSize: isHorizontal ? '24px' : '21px',
            fontWeight: 500,
            lineHeight: 1.25,
            color: colors.primary,
          }}
        >
          {expert.name}
        </h3>
        <p
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: colors.accent,
            lineHeight: 1.4,
          }}
        >
          {expert.qualification}
        </p>
        <p
          style={{
            fontSize: '15px',
            color: colors.textMuted,
            lineHeight: 1.5,
          }}
        >
          {expert.speciality}
        </p>

        {isHorizontal || layout === 'horizontal' ? (
          <>
            <p
              style={{
                fontSize: '16px',
                lineHeight: 1.6,
                color: colors.text,
                marginTop: '8px',
              }}
            >
              {expert.bio}
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                marginTop: '12px',
                paddingTop: '12px',
                borderTop: `1px solid ${colors.border}`,
                fontSize: '14px',
                color: colors.textMuted,
              }}
            >
              <span>
                <strong style={{ color: colors.text }}>Experience:</strong> {expert.experience}
              </span>
              <span>
                <strong style={{ color: colors.text }}>Registration:</strong> {expert.registration}
              </span>
            </div>
          </>
        ) : null}
      </div>
    </article>
  );
}
