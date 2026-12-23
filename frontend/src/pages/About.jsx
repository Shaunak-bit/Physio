import React from 'react';
import { Check } from 'lucide-react';
import {
  aboutFacts,
  clinic,
  experts,
  images,
  missionVision,
  treatmentMethods,
  whyChooseUs,
} from '../data/content';
import { colors, fonts, radii, spacing, breakpoints } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { SectionHeading } from '../components/SectionHeading';
import { ExpertCard } from '../components/ExpertCard';
import { CTABanner } from '../components/CTABanner';

export function About() {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);

  const sectionPadding = `${isMobile ? spacing.sectionMobile : spacing.sectionDesktop} ${
    isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop
  }`;

  const containerStyle = {
    maxWidth: spacing.maxWidth,
    margin: '0 auto',
  };

  return (
    <>
      {/* 1. Header: large left-aligned heading over a wide clinic photo */}
      <section
        style={{
          position: 'relative',
          minHeight: isMobile ? '340px' : '440px',
          display: 'flex',
          alignItems: 'flex-end',
          backgroundColor: colors.primary,
          overflow: 'hidden',
        }}
      >
        <img
          src={images.clinicWide}
          alt="Interior of Bramwell Physiotherapy clinic in a bright converted townhouse"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(20, 53, 42, 0.88) 0%, rgba(20, 53, 42, 0.45) 55%, rgba(20, 53, 42, 0.22) 100%)',
          }}
        />
        <div
          style={{
            ...containerStyle,
            position: 'relative',
            zIndex: 1,
            width: '100%',
            padding: `${isMobile ? '48px' : '64px'} ${
              isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop
            }`,
          }}
        >
          <p
            style={{
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#E5B29E',
              marginBottom: '12px',
            }}
          >
            About {clinic.shortName}
          </p>
          <h1
            style={{
              fontFamily: fonts.heading,
              fontSize: isMobile ? '36px' : '54px',
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              maxWidth: '720px',
            }}
          >
            Unhurried, practical physiotherapy rooted in {clinic.city}.
          </h1>
        </div>
      </section>

      {/* 2. Introduction and experience: story on the left, key facts stacked on the right */}
      <section style={{ backgroundColor: colors.bg, padding: sectionPadding }}>
        <div
          style={{
            ...containerStyle,
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1.45fr 0.9fr',
            gap: isMobile ? '40px' : '72px',
            alignItems: 'start',
          }}
        >
          <div>
            <SectionHeading
              eyebrow="Our story"
              title={`Opened in ${clinic.founded} with two treatment rooms and a simple promise.`}
              style={{ marginBottom: '20px' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '18px', lineHeight: 1.7 }}>
              <p>
                After years working inside busy hospital outpatient departments and larger private
                chains, our founders noticed the same frustration again and again: patients wanted
                time to understand what was wrong, not a rushed twenty-minute slot and a generic
                exercise sheet.
              </p>
              <p>
                We opened on Bramwell Terrace in Clifton Village to build a calmer alternative.
                Every initial appointment runs a full hour, follow-ups run 45 minutes, and you stay
                with the same chartered physiotherapist from assessment through to your final
                strength check.
              </p>
              <p style={{ color: colors.textMuted, fontSize: '16px' }}>
                {clinic.sampleNotice}
              </p>
            </div>
          </div>

          <aside
            aria-label="Key clinic figures (sample)"
            style={{
              backgroundColor: colors.bgAlt,
              border: `1px solid ${colors.border}`,
              borderRadius: radii.card,
              padding: isMobile ? '24px' : '32px',
            }}
          >
            <p
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: colors.accent,
                marginBottom: '18px',
              }}
            >
              At a glance (sample figures)
            </p>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {aboutFacts.map((fact, idx) => (
                <div
                  key={fact.label}
                  style={{
                    padding: '16px 0',
                    borderTop: idx === 0 ? `1px solid ${colors.border}` : 'none',
                    borderBottom: `1px solid ${colors.border}`,
                  }}
                >
                  <p
                    style={{
                      fontFamily: fonts.heading,
                      fontSize: '34px',
                      fontWeight: 500,
                      lineHeight: 1.1,
                      color: colors.primary,
                      marginBottom: '4px',
                    }}
                  >
                    {fact.value}
                  </p>
                  <p style={{ fontSize: '15px', color: colors.textMuted }}>{fact.label}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Mission and vision: two columns, one sand and one deep green */}
      <section style={{ backgroundColor: colors.bg, padding: `0 ${isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop} ${isMobile ? spacing.sectionMobile : spacing.sectionDesktop}` }}>
        <div
          style={{
            ...containerStyle,
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            borderRadius: radii.card,
            overflow: 'hidden',
            border: `1px solid ${colors.border}`,
          }}
        >
          <div
            style={{
              backgroundColor: colors.bgAlt,
              padding: isMobile ? '36px 24px' : '52px 48px',
            }}
          >
            <p
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: colors.accent,
                marginBottom: '12px',
              }}
            >
              {missionVision.mission.eyebrow}
            </p>
            <h2
              style={{
                fontFamily: fonts.heading,
                fontSize: isMobile ? '26px' : '32px',
                fontWeight: 500,
                lineHeight: 1.2,
                color: colors.primary,
                marginBottom: '16px',
              }}
            >
              {missionVision.mission.title}
            </h2>
            <p style={{ fontSize: '17px', lineHeight: 1.65, color: colors.text }}>
              {missionVision.mission.body}
            </p>
          </div>

          <div
            style={{
              backgroundColor: colors.primary,
              padding: isMobile ? '36px 24px' : '52px 48px',
            }}
          >
            <p
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#E5B29E',
                marginBottom: '12px',
              }}
            >
              {missionVision.vision.eyebrow}
            </p>
            <h2
              style={{
                fontFamily: fonts.heading,
                fontSize: isMobile ? '26px' : '32px',
                fontWeight: 500,
                lineHeight: 1.2,
                color: '#FFFFFF',
                marginBottom: '16px',
              }}
            >
              {missionVision.vision.title}
            </h2>
            <p style={{ fontSize: '17px', lineHeight: 1.65, color: colors.textOnDarkMuted }}>
              {missionVision.vision.body}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Services, specializations & rehab methods: alternating photo and text rows */}
      <section
        id="methods"
        style={{
          backgroundColor: colors.bgAlt,
          padding: sectionPadding,
          borderTop: `1px solid ${colors.border}`,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div style={containerStyle}>
          <SectionHeading
            eyebrow="Methods & rehabilitation"
            title="How we combine hands-on care with practical strength work."
            description="Every treatment plan draws on the mix of methods suited to your symptoms, goals, and day-to-day routine."
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '48px' : '72px' }}>
            {treatmentMethods.map((method, index) => {
              const reverse = index % 2 === 1 && !isMobile;
              return (
                <div
                  key={method.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: isMobile ? '24px' : '56px',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ order: reverse ? 2 : 1 }}>
                    <div
                      style={{
                        aspectRatio: '4 / 3',
                        borderRadius: radii.image,
                        overflow: 'hidden',
                        border: `1px solid ${colors.border}`,
                        backgroundColor: colors.bg,
                      }}
                    >
                      <img
                        src={method.image}
                        alt={method.imageAlt}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  </div>

                  <div style={{ order: reverse ? 1 : 2 }}>
                    <p
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: colors.accent,
                        marginBottom: '10px',
                      }}
                    >
                      {method.eyebrow}
                    </p>
                    <h3
                      style={{
                        fontFamily: fonts.heading,
                        fontSize: isMobile ? '26px' : '30px',
                        fontWeight: 500,
                        lineHeight: 1.22,
                        color: colors.primary,
                        marginBottom: '14px',
                      }}
                    >
                      {method.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '17px',
                        lineHeight: 1.65,
                        color: colors.text,
                        marginBottom: '18px',
                      }}
                    >
                      {method.description}
                    </p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {method.points.map((point) => (
                        <li
                          key={point}
                          style={{
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'flex-start',
                            fontSize: '16px',
                            color: colors.text,
                          }}
                        >
                          <Check
                            size={18}
                            style={{ color: colors.primary, marginTop: '4px', flexShrink: 0 }}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Physiotherapist profiles: wider horizontal cards */}
      <section id="team" style={{ backgroundColor: colors.bg, padding: sectionPadding }}>
        <div style={containerStyle}>
          <SectionHeading
            eyebrow="Our clinicians (sample profiles)"
            title="Experienced physiotherapists across spine, sport, pelvic health, and surgery."
            description="Every member of the team holds full registration and completes regular postgraduate training."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1fr',
              gap: '24px',
            }}
          >
            {experts.map((expert) => (
              <ExpertCard key={expert.id} expert={expert} layout="horizontal" />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why choose us: simple checklist */}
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
            gridTemplateColumns: isMobile ? '1fr' : '0.9fr 1.35fr',
            gap: isMobile ? '32px' : '64px',
            alignItems: 'start',
          }}
        >
          <SectionHeading
            eyebrow="Why choose us"
            title="Small details that make recovery easier to stick with."
            description="Here is what patients tell us feels different about coming to Bramwell."
            style={{ marginBottom: 0 }}
          />

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column' }}>
            {whyChooseUs.map((item, idx) => (
              <li
                key={item}
                style={{
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                  padding: '18px 0',
                  borderTop: idx === 0 ? `1px solid ${colors.border}` : 'none',
                  borderBottom: `1px solid ${colors.border}`,
                  fontSize: '17px',
                  lineHeight: 1.55,
                  color: colors.text,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    backgroundColor: colors.primary,
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  <Check size={15} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Facilities and patient care approach: text beside a facility photo */}
      <section style={{ backgroundColor: colors.bg, padding: sectionPadding }}>
        <div
          style={{
            ...containerStyle,
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1.1fr',
            gap: isMobile ? '32px' : '60px',
            alignItems: 'center',
          }}
        >
          <div>
            <SectionHeading
              eyebrow="Facilities & patient care"
              title="A calm place designed so you do not feel like a number."
              style={{ marginBottom: '20px' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '17px', lineHeight: 1.65 }}>
              <p>
                Our ground-floor rooms were fitted out with acoustic insulation, natural daylight,
                and wide doorways so conversations stay private and wheelchair or buggy access is
                effortless.
              </p>
              <p>
                When you arrive, you will be greeted at reception, offered a glass of water, and
                seen on time. If you ever have a quick question about an exercise between
                appointments, you can email reception and your physiotherapist replies personally.
              </p>
            </div>
          </div>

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
              src={images.facilityReception}
              alt="Bright light-wood reception desk and welcome area at Bramwell Physiotherapy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* 8. Appointment and enquiry call-to-action */}
      <CTABanner
        heading="Not sure which physiotherapist or session length to choose?"
        description="Send us a brief note about your symptoms and we will suggest the best first step before you commit to booking."
        primaryLabel="Book appointment"
        primaryTo="/contact?type=appointment"
        secondaryLabel="General enquiry"
        secondaryTo="/contact"
      />
    </>
  );
}
