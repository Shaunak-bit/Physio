import React, { useState } from 'react';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  approachSteps,
  clinic,
  contactDetails,
  experts,
  facilities,
  homeHero,
  homeIntro,
  images,
  services,
  specializations,
  testimonials,
} from '../data/content';
import { colors, fonts, radii, shadows, spacing, breakpoints } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { ExpertCard } from '../components/ExpertCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { CTABanner } from '../components/CTABanner';

export function Home() {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);

  const activeService = services[selectedServiceIndex];
  const featuredTestimonial = testimonials.find((item) => item.featured) || testimonials[0];
  const otherTestimonials = testimonials.filter((item) => item.id !== featuredTestimonial.id);

  const sectionPadding = `${isMobile ? spacing.sectionMobile : spacing.sectionDesktop} ${
    isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop
  }`;

  const containerStyle = {
    maxWidth: spacing.maxWidth,
    margin: '0 auto',
  };

  return (
    <>
      {/* 1. Hero section: 55% left copy & actions, tall photo right with overlapping hours card */}
      <section
        style={{
          backgroundColor: colors.bg,
          padding: `${isMobile ? '36px' : '64px'} ${
            isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop
          } ${isMobile ? '56px' : '96px'}`,
        }}
      >
        <div
          style={{
            ...containerStyle,
            display: 'grid',
            gridTemplateColumns: isMobile || isTablet ? '1fr' : '1.22fr 1fr',
            gap: isMobile ? '36px' : '56px',
            alignItems: 'center',
          }}
        >
          <div style={{ maxWidth: '600px' }}>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: colors.accent,
                marginBottom: '16px',
              }}
            >
              {homeHero.eyebrow}
            </p>
            <h1
              style={{
                fontFamily: fonts.heading,
                fontSize: isMobile ? '36px' : '56px',
                fontWeight: 500,
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                color: colors.primary,
                marginBottom: '22px',
              }}
            >
              {homeHero.headline}
            </h1>
            <p
              style={{
                fontSize: isMobile ? '17px' : '18px',
                lineHeight: 1.65,
                color: colors.text,
                marginBottom: '32px',
                maxWidth: '520px',
              }}
            >
              {homeHero.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <Button to="/contact?type=appointment" variant="primary" size="lg">
                {homeHero.primaryCta}
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/about" variant="secondary" size="lg">
                {homeHero.secondaryCta}
              </Button>
            </div>
            <p
              style={{
                marginTop: '24px',
                fontSize: '14px',
                color: colors.textMuted,
              }}
            >
              {clinic.sampleNotice}
            </p>
          </div>

          <div
            style={{
              position: 'relative',
              paddingBottom: isMobile ? '0' : '24px',
            }}
          >
            <div
              style={{
                aspectRatio: isMobile ? '4 / 5' : '3 / 4',
                maxHeight: isMobile ? '460px' : '580px',
                width: '100%',
                borderRadius: radii.image,
                overflow: 'hidden',
                backgroundColor: colors.bgAlt,
                border: `1px solid ${colors.border}`,
              }}
            >
              <img
                src={images.heroTreatment}
                alt={homeHero.imageAlt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                }}
              />
            </div>

            {/* Small overlapping opening-hours card */}
            <aside
              aria-label="Opening hours"
              style={{
                position: isMobile ? 'relative' : 'absolute',
                left: isMobile ? 'auto' : '-36px',
                bottom: isMobile ? 'auto' : '0',
                marginTop: isMobile ? '16px' : '0',
                width: isMobile ? '100%' : '260px',
                backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`,
                borderLeft: `4px solid ${colors.primary}`,
                borderRadius: radii.card,
                padding: '18px 20px',
                boxShadow: shadows.floating,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '12px',
                  color: colors.primary,
                }}
              >
                <Clock size={16} aria-hidden="true" />
                <span
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: '16px',
                    fontWeight: 600,
                  }}
                >
                  {homeHero.hoursCardTitle}
                </span>
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '5px',
                  fontSize: '14px',
                  color: colors.text,
                }}
              >
                {contactDetails.hours.map((entry) => (
                  <li
                    key={entry.days}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <span style={{ color: colors.textMuted }}>{entry.days}</span>
                    <span style={{ fontWeight: 600 }}>{entry.time}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Introduction: short paragraph beside a large serif pull quote */}
      <section
        style={{
          backgroundColor: colors.bgAlt,
          padding: sectionPadding,
          borderTop: `1px solid ${colors.border}`,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div
          style={{
            ...containerStyle,
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1.25fr',
            gap: isMobile ? '32px' : '72px',
            alignItems: 'start',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: colors.accent,
                marginBottom: '14px',
              }}
            >
              {homeIntro.eyebrow}
            </p>
            <p style={{ fontSize: isMobile ? '17px' : '18px', lineHeight: 1.7, color: colors.text }}>
              {homeIntro.paragraph}
            </p>
          </div>

          <figure
            style={{
              paddingLeft: isMobile ? '20px' : '36px',
              borderLeft: `3px solid ${colors.accent}`,
            }}
          >
            <blockquote
              style={{
                fontFamily: fonts.heading,
                fontSize: isMobile ? '24px' : '32px',
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 1.32,
                color: colors.primary,
                marginBottom: '18px',
              }}
            >
              “{homeIntro.pullQuote}”
            </blockquote>
            <figcaption style={{ fontSize: '15px', color: colors.textMuted, fontWeight: 600 }}>
              — {homeIntro.attribution}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 3. Services & treatments: numbered list with thin dividers beside one photo */}
      <section style={{ backgroundColor: colors.bg, padding: sectionPadding }}>
        <div style={containerStyle}>
          <SectionHeading
            eyebrow="Services & treatments"
            title="Care for everyday aches, sports injuries, and surgical recovery."
            description="Select a treatment area below to preview how we work with it in the clinic."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile || isTablet ? '1fr' : '1.15fr 1fr',
              gap: isMobile ? '32px' : '56px',
              alignItems: 'start',
            }}
          >
            <div>
              {services.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  isActive={index === selectedServiceIndex}
                  onSelect={() => setSelectedServiceIndex(index)}
                  showBottomBorder={index === services.length - 1}
                />
              ))}
              <div style={{ marginTop: '28px' }}>
                <Button to="/about#methods" variant="secondary">
                  Read full treatment methods
                </Button>
              </div>
            </div>

            <div
              style={{
                position: isMobile || isTablet ? 'static' : 'sticky',
                top: '104px',
              }}
            >
              <div
                style={{
                  aspectRatio: '4 / 3',
                  borderRadius: radii.image,
                  overflow: 'hidden',
                  border: `1px solid ${colors.border}`,
                  backgroundColor: colors.bgAlt,
                }}
              >
                <img
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <p
                style={{
                  marginTop: '14px',
                  fontSize: '15px',
                  color: colors.textMuted,
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: colors.primary }}>
                  {activeService.number} — {activeService.title}.
                </strong>{' '}
                {activeService.duration}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Approach & specializations: deep green background, white text */}
      <section
        style={{
          backgroundColor: colors.primary,
          color: colors.textOnDark,
          padding: sectionPadding,
        }}
      >
        <div style={containerStyle}>
          <SectionHeading
            light
            eyebrow="Our approach"
            title="Three straightforward stages from first visit to lasting recovery."
            description="No confusing jargon and no open-ended treatment plans. You always know what we are working toward next."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
              gap: isMobile ? '28px' : '40px',
              paddingBottom: isMobile ? '40px' : '56px',
              borderBottom: '1px solid rgba(250, 247, 242, 0.2)',
            }}
          >
            {approachSteps.map((item) => (
              <div
                key={item.title}
                style={{
                  borderTop: '2px solid rgba(250, 247, 242, 0.35)',
                  paddingTop: '20px',
                }}
              >
                <p
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#E5B29E',
                    marginBottom: '8px',
                  }}
                >
                  {item.step}
                </p>
                <h3
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: '26px',
                    fontWeight: 500,
                    color: '#FFFFFF',
                    marginBottom: '10px',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.65, color: colors.textOnDarkMuted }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              paddingTop: isMobile ? '36px' : '48px',
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '0.85fr 1.6fr',
              gap: isMobile ? '24px' : '48px',
              alignItems: 'start',
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: fonts.heading,
                  fontSize: '24px',
                  fontWeight: 500,
                  color: '#FFFFFF',
                  marginBottom: '8px',
                }}
              >
                Common conditions we treat
              </h3>
              <p style={{ fontSize: '16px', color: colors.textOnDarkMuted, lineHeight: 1.6 }}>
                If your problem is not listed here, call reception and one of our physiotherapists
                will tell you honestly whether we can help.
              </p>
            </div>

            <ul
              style={{
                listStyle: 'none',
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                columnGap: '36px',
                rowGap: '14px',
              }}
            >
              {specializations.map((spec) => (
                <li
                  key={spec}
                  style={{
                    paddingBottom: '12px',
                    borderBottom: '1px solid rgba(250, 247, 242, 0.16)',
                    fontSize: '16px',
                    color: colors.textOnDark,
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '10px',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: '#E5B29E',
                      flexShrink: 0,
                      transform: 'translateY(-2px)',
                    }}
                  />
                  {spec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Meet our physiotherapists */}
      <section style={{ backgroundColor: colors.bg, padding: sectionPadding }}>
        <div style={containerStyle}>
          <div
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              justifyContent: 'space-between',
              alignItems: isMobile ? 'flex-start' : 'flex-end',
              gap: '20px',
              marginBottom: isMobile ? '32px' : '48px',
            }}
          >
            <SectionHeading
              eyebrow="Our team (sample profiles)"
              title="Meet the physiotherapists."
              description="You see the same clinician throughout your recovery, so you never have to repeat your story."
              style={{ marginBottom: 0 }}
            />
            <Button to="/about#team" variant="secondary">
              Full biographies
            </Button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile
                ? '1fr'
                : isTablet
                  ? 'repeat(2, 1fr)'
                  : 'repeat(4, 1fr)',
              gap: isMobile ? '32px' : '24px',
            }}
          >
            {experts.map((expert) => (
              <ExpertCard key={expert.id} expert={expert} layout="vertical" />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials: one large quote + two smaller ones on sand background */}
      <section
        style={{
          backgroundColor: colors.bgAlt,
          padding: sectionPadding,
          borderTop: `1px solid ${colors.border}`,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div style={containerStyle}>
          <SectionHeading
            eyebrow="Patient notes (samples)"
            title="What people say after finishing treatment."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile || isTablet ? '1fr' : '1.35fr 1fr',
              gap: '24px',
              alignItems: 'stretch',
            }}
          >
            <TestimonialCard testimonial={featuredTestimonial} featured />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {otherTestimonials.map((item) => (
                <TestimonialCard key={item.id} testimonial={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Facilities: uneven photo grid with captions */}
      <section style={{ backgroundColor: colors.bg, padding: sectionPadding }}>
        <div style={containerStyle}>
          <SectionHeading
            eyebrow="Inside the clinic"
            title="Quiet treatment rooms and space to move."
            description="Located on the ground floor of a converted terrace off Clifton Village, with step-free entry from the street."
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: isMobile ? '28px' : '32px',
            }}
          >
            {/* Row 1: wide left, narrower right */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1.45fr 1fr',
                gap: isMobile ? '28px' : '24px',
              }}
            >
              {facilities.slice(0, 2).map((facility) => (
                <figure key={facility.id}>
                  <div
                    style={{
                      height: isMobile ? '240px' : '340px',
                      borderRadius: radii.image,
                      overflow: 'hidden',
                      border: `1px solid ${colors.border}`,
                      backgroundColor: colors.bgAlt,
                    }}
                  >
                    <img
                      src={facility.image}
                      alt={facility.imageAlt}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <figcaption style={{ marginTop: '12px' }}>
                    <h3
                      style={{
                        fontFamily: fonts.heading,
                        fontSize: '19px',
                        fontWeight: 500,
                        color: colors.primary,
                        marginBottom: '4px',
                      }}
                    >
                      {facility.title}
                    </h3>
                    <p style={{ fontSize: '15px', color: colors.textMuted, lineHeight: 1.55 }}>
                      {facility.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Row 2: narrower left, wide right */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1.45fr',
                gap: isMobile ? '28px' : '24px',
              }}
            >
              {facilities.slice(2, 4).map((facility) => (
                <figure key={facility.id}>
                  <div
                    style={{
                      height: isMobile ? '240px' : '320px',
                      borderRadius: radii.image,
                      overflow: 'hidden',
                      border: `1px solid ${colors.border}`,
                      backgroundColor: colors.bgAlt,
                    }}
                  >
                    <img
                      src={facility.image}
                      alt={facility.imageAlt}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <figcaption style={{ marginTop: '12px' }}>
                    <h3
                      style={{
                        fontFamily: fonts.heading,
                        fontSize: '19px',
                        fontWeight: 500,
                        color: colors.primary,
                        marginBottom: '4px',
                      }}
                    >
                      {facility.title}
                    </h3>
                    <p style={{ fontSize: '15px', color: colors.textMuted, lineHeight: 1.55 }}>
                      {facility.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Terracotta appointment call-to-action */}
      <CTABanner
        heading="Ready to get a clear answer on what is causing your pain?"
        description="Initial assessments last a full hour and include hands-on testing, plain-English explanations, and a realistic starting plan."
        primaryLabel="Book appointment"
        primaryTo="/contact?type=appointment"
        secondaryLabel="Ask a question"
        secondaryTo="/contact"
      />

      {/* 9. Contact information band before Footer */}
      <section
        style={{
          backgroundColor: colors.bgAlt,
          padding: `${isMobile ? '48px' : '64px'} ${
            isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop
          }`,
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <div
          style={{
            ...containerStyle,
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : isTablet
                ? '1fr 1fr'
                : '1.2fr 1fr 1fr 1.1fr',
            gap: isMobile ? '28px' : '32px',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: colors.accent,
                marginBottom: '8px',
              }}
            >
              Visit us
            </p>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <MapPin size={18} style={{ color: colors.primary, marginTop: '4px', flexShrink: 0 }} aria-hidden="true" />
              <div style={{ fontSize: '16px', color: colors.text }}>
                <p style={{ fontWeight: 600 }}>{contactDetails.addressLine1}</p>
                <p>{contactDetails.addressLine2}</p>
                <p style={{ fontSize: '14px', color: colors.textMuted, marginTop: '6px' }}>
                  {contactDetails.parkingNote}
                </p>
              </div>
            </div>
          </div>

          <div>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: colors.accent,
                marginBottom: '8px',
              }}
            >
              Telephone
            </p>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Phone size={18} style={{ color: colors.primary, flexShrink: 0 }} aria-hidden="true" />
              <a
                href={`tel:${contactDetails.phoneHref}`}
                style={{ fontSize: '17px', fontWeight: 600, color: colors.primary, textDecoration: 'none' }}
              >
                {contactDetails.phone}
              </a>
            </div>
          </div>

          <div>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: colors.accent,
                marginBottom: '8px',
              }}
            >
              Email
            </p>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Mail size={18} style={{ color: colors.primary, flexShrink: 0 }} aria-hidden="true" />
              <a
                href={`mailto:${contactDetails.email}`}
                style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  color: colors.primary,
                  textDecoration: 'none',
                  wordBreak: 'break-word',
                }}
              >
                {contactDetails.email}
              </a>
            </div>
          </div>

          <div>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: colors.accent,
                marginBottom: '8px',
              }}
            >
              Opening hours
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '15px' }}>
              {contactDetails.hours.map((entry) => (
                <li
                  key={entry.days}
                  style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}
                >
                  <span style={{ color: colors.textMuted }}>{entry.days}</span>
                  <span style={{ fontWeight: 600, color: colors.text }}>{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
