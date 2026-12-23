import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { colors, fonts, spacing, breakpoints, transitions } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useHover } from '../hooks/useHover';
import { clinic } from '../data/content';
import { Button } from './Button';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function NavItem({ label, to, isActive, onClick, isMobile = false }) {
  const [isHovered, hoverProps] = useHover();

  return (
    <Link
      to={to}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      style={{
        fontSize: isMobile ? '18px' : '16px',
        fontWeight: isActive ? 600 : 500,
        color: isActive || isHovered ? colors.primary : colors.text,
        textDecoration: 'none',
        padding: isMobile ? '10px 0' : '6px 0',
        borderBottom: isActive
          ? `2px solid ${colors.primary}`
          : isHovered
            ? `2px solid ${colors.borderStrong}`
            : '2px solid transparent',
        transition: transitions.fast,
        width: isMobile ? 'fit-content' : 'auto',
      }}
      {...hoverProps}
    >
      {label}
    </Link>
  );
}

/**
 * Sticky off-white navigation bar.
 * Logo left, page links and "Book appointment" CTA right.
 * Collapses into a toggle menu on mobile viewports.
 */
export function Navbar() {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile drawer whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: colors.bg,
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <div
        style={{
          maxWidth: spacing.maxWidth,
          margin: '0 auto',
          padding: `14px ${isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: colors.primary,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              backgroundColor: colors.primary,
              color: colors.textOnDark,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: fonts.heading,
              fontSize: '18px',
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            B
          </span>
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span
              style={{
                fontFamily: fonts.heading,
                fontSize: isMobile ? '17px' : '19px',
                fontWeight: 600,
                color: colors.primary,
              }}
            >
              {clinic.shortName}
            </span>
            <span
              style={{
                fontSize: '12px',
                color: colors.textMuted,
                letterSpacing: '0.02em',
              }}
            >
              Physiotherapy &amp; Rehab
            </span>
          </span>
        </Link>

        {isMobile ? (
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            style={{
              background: 'transparent',
              border: `1px solid ${colors.border}`,
              borderRadius: '6px',
              width: '42px',
              height: '42px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: colors.primary,
              cursor: 'pointer',
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        ) : (
          <nav
            aria-label="Main navigation"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '32px',
            }}
          >
            {navLinks.map((link) => (
              <NavItem
                key={link.to}
                label={link.label}
                to={link.to}
                isActive={location.pathname === link.to}
              />
            ))}
            <Button to="/contact?type=appointment" variant="primary" size="sm">
              Book appointment
            </Button>
          </nav>
        )}
      </div>

      {isMobile && menuOpen && (
        <nav
          aria-label="Mobile navigation"
          style={{
            backgroundColor: colors.bg,
            borderTop: `1px solid ${colors.border}`,
            padding: `16px ${spacing.pagePaddingMobile} 24px`,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {navLinks.map((link) => (
            <NavItem
              key={link.to}
              label={link.label}
              to={link.to}
              isActive={location.pathname === link.to}
              isMobile
              onClick={() => setMenuOpen(false)}
            />
          ))}
          <div style={{ marginTop: '12px' }}>
            <Button
              to="/contact?type=appointment"
              variant="primary"
              fullWidth
              onClick={() => setMenuOpen(false)}
            >
              Book appointment
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
