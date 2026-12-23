import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { colors, fonts, spacing, breakpoints, transitions } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useHover } from '../hooks/useHover';
import { clinic, contactDetails } from '../data/content';

function FooterLink({ to, children }) {
  const [isHovered, hoverProps] = useHover();
  return (
    <Link
      to={to}
      style={{
        color: isHovered ? '#FFFFFF' : colors.textOnDarkMuted,
        textDecoration: isHovered ? 'underline' : 'none',
        fontSize: '15px',
        transition: transitions.fast,
      }}
      {...hoverProps}
    >
      {children}
    </Link>
  );
}

function SocialLink({ href, label, Icon }) {
  const [isHovered, hoverProps] = useHover();
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      style={{
        width: '38px',
        height: '38px',
        borderRadius: '6px',
        border: `1px solid ${isHovered ? colors.accent : 'rgba(250, 247, 242, 0.25)'}`,
        backgroundColor: isHovered ? colors.accent : 'transparent',
        color: colors.textOnDark,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: transitions.fast,
      }}
      {...hoverProps}
    >
      <Icon size={16} aria-hidden="true" />
    </a>
  );
}

export function Footer() {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);

  const headingStyle = {
    fontFamily: fonts.heading,
    fontSize: '18px',
    fontWeight: 500,
    color: colors.textOnDark,
    marginBottom: '16px',
  };

  return (
    <footer
      style={{
        backgroundColor: colors.footer,
        color: colors.textOnDarkMuted,
        padding: `${isMobile ? '52px' : '72px'} ${isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop} 32px`,
      }}
    >
      <div style={{ maxWidth: spacing.maxWidth, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : isTablet
                ? '1fr 1fr'
                : '1.3fr 1fr 1fr 0.9fr',
            gap: isMobile ? '36px' : '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid rgba(250, 247, 242, 0.14)',
          }}
        >
          {/* Clinic summary */}
          <div>
            <p
              style={{
                fontFamily: fonts.heading,
                fontSize: '22px',
                fontWeight: 500,
                color: colors.textOnDark,
                marginBottom: '12px',
              }}
            >
              {clinic.name}
            </p>
            <p style={{ fontSize: '15px', lineHeight: 1.65, maxWidth: '300px', marginBottom: '20px' }}>
              An independent physiotherapy and rehabilitation clinic serving {clinic.city} with
              one-to-one assessments, manual therapy, and practical exercise rehab.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <SocialLink
                href={contactDetails.socials.instagram}
                label="Instagram (sample link)"
                Icon={FaInstagram}
              />
              <SocialLink
                href={contactDetails.socials.facebook}
                label="Facebook (sample link)"
                Icon={FaFacebookF}
              />
              <SocialLink
                href={contactDetails.socials.linkedin}
                label="LinkedIn (sample link)"
                Icon={FaLinkedinIn}
              />
            </div>
          </div>

          {/* Contact details */}
          <div>
            <h3 style={headingStyle}>Contact</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '15px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={17} style={{ marginTop: '4px', flexShrink: 0, color: colors.textOnDark }} aria-hidden="true" />
                <span>
                  {contactDetails.addressLine1}, {contactDetails.addressLine2}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Phone size={17} style={{ flexShrink: 0, color: colors.textOnDark }} aria-hidden="true" />
                <a
                  href={`tel:${contactDetails.phoneHref}`}
                  style={{ color: colors.textOnDarkMuted, textDecoration: 'none' }}
                >
                  {contactDetails.phone}
                </a>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Mail size={17} style={{ flexShrink: 0, color: colors.textOnDark }} aria-hidden="true" />
                <a
                  href={`mailto:${contactDetails.email}`}
                  style={{ color: colors.textOnDarkMuted, textDecoration: 'none' }}
                >
                  {contactDetails.email}
                </a>
              </div>
            </div>
          </div>

          {/* Opening hours */}
          <div>
            <h3 style={headingStyle}>Opening hours</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '15px' }}>
              {contactDetails.hours.map((entry) => (
                <li
                  key={entry.days}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                    maxWidth: '250px',
                  }}
                >
                  <span>{entry.days}</span>
                  <span style={{ color: colors.textOnDark }}>{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Page links */}
          <div>
            <h3 style={headingStyle}>Explore</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About the clinic</FooterLink>
              <FooterLink to="/contact">Contact &amp; enquiries</FooterLink>
              <FooterLink to="/contact?type=appointment">Book appointment</FooterLink>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            gap: '8px',
            fontSize: '14px',
            color: '#B5C2BA',
          }}
        >
          <p>
            © {new Date().getFullYear()} {clinic.name}. Sample frontend clinic website.
          </p>
          <p>Names, reviews, figures, and contact details shown on this site are samples.</p>
        </div>
      </div>
    </footer>
  );
}
