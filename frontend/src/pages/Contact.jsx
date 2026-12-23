import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { clinic, contactDetails, faqs } from '../data/content';
import { colors, fonts, radii, shadows, spacing, breakpoints, transitions } from '../styles/theme';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useHover } from '../hooks/useHover';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';

function PanelSocialLink({ href, label, Icon }) {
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
        border: `1px solid ${isHovered ? '#E5B29E' : 'rgba(250, 247, 242, 0.28)'}`,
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

function FaqItem({ item, isOpen, onToggle, isFirst }) {
  const [isHovered, hoverProps] = useHover();

  return (
    <div
      style={{
        borderTop: isFirst ? `1px solid ${colors.border}` : 'none',
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${item.id}`}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          padding: '22px 4px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          textAlign: 'left',
          cursor: 'pointer',
          color: isOpen || isHovered ? colors.primary : colors.text,
          transition: transitions.fast,
        }}
        {...hoverProps}
      >
        <span
          style={{
            fontFamily: fonts.heading,
            fontSize: '20px',
            fontWeight: 500,
            lineHeight: 1.35,
          }}
        >
          {item.question}
        </span>
        <ChevronDown
          size={20}
          aria-hidden="true"
          style={{
            flexShrink: 0,
            color: colors.accent,
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: transitions.fast,
          }}
        />
      </button>

      {isOpen && (
        <div
          id={`faq-panel-${item.id}`}
          style={{
            padding: '0 36px 24px 4px',
            fontSize: '17px',
            lineHeight: 1.65,
            color: colors.textMuted,
            maxWidth: '720px',
          }}
        >
          {item.answer}
        </div>
      )}
    </div>
  );
}

const initialFormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

function validateForm(values, inquiryType) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters for your name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!values.message.trim()) {
    errors.message =
      inquiryType === 'appointment'
        ? 'Please tell us briefly what you need help with and your preferred days or times.'
        : 'Please write your question so we know how to help.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please add a little more detail (at least 10 characters).';
  }

  return errors;
}

export function Contact() {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize enquiry toggle from ?type=appointment query parameter
  const initialType = searchParams.get('type') === 'appointment' ? 'appointment' : 'general';
  const [inquiryType, setInquiryType] = useState(initialType);
  const [values, setValues] = useState(initialFormValues);
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [openFaqId, setOpenFaqId] = useState(faqs[0].id);

  // Keep toggle in sync if user clicks "Book appointment" while already on /contact
  useEffect(() => {
    const paramType = searchParams.get('type') === 'appointment' ? 'appointment' : 'general';
    setInquiryType(paramType);
  }, [searchParams]);

  const handleToggleType = (type) => {
    setInquiryType(type);
    setSubmittedRecord(null);
    if (type === 'appointment') {
      setSearchParams({ type: 'appointment' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values, inquiryType);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedRecord(null);
      return;
    }

    setSubmittedRecord({
      name: values.name.trim(),
      type: inquiryType,
      email: values.email.trim(),
    });
    setValues(initialFormValues);
  };

  const fieldLabelStyle = {
    display: 'block',
    fontSize: '15px',
    fontWeight: 600,
    color: colors.text,
    marginBottom: '6px',
  };

  const getInputStyle = (hasError) => ({
    width: '100%',
    padding: '12px 14px',
    borderRadius: radii.input,
    border: `1.5px solid ${hasError ? colors.error : colors.borderStrong}`,
    backgroundColor: hasError ? colors.errorBg : '#FFFFFF',
    color: colors.text,
    fontSize: '16px',
    lineHeight: 1.5,
    transition: transitions.fast,
  });

  const errorTextStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    marginTop: '6px',
    fontSize: '14px',
    fontWeight: 600,
    color: colors.error,
    lineHeight: 1.4,
  };

  const containerStyle = {
    maxWidth: spacing.maxWidth,
    margin: '0 auto',
  };

  return (
    <>
      {/* 1. Header: short heading and one line on what happens after an enquiry */}
      <section
        style={{
          backgroundColor: colors.bg,
          padding: `${isMobile ? '44px' : '72px'} ${
            isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop
          } ${isMobile ? '28px' : '40px'}`,
        }}
      >
        <div style={containerStyle}>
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
            Contact &amp; bookings
          </p>
          <h1
            style={{
              fontFamily: fonts.heading,
              fontSize: isMobile ? '36px' : '50px',
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: colors.primary,
              marginBottom: '14px',
              maxWidth: '700px',
            }}
          >
            Get in touch with {clinic.shortName}.
          </h1>
          <p
            style={{
              fontSize: isMobile ? '17px' : '18px',
              color: colors.textMuted,
              maxWidth: '640px',
              lineHeight: 1.6,
            }}
          >
            After you send a message, reception replies within one working day to answer your
            question or confirm an appointment time that suits you.
          </p>
        </div>
      </section>

      {/* 2. Main area: white form box (60%) on left, deep green clinic panel on right */}
      <section
        style={{
          backgroundColor: colors.bg,
          padding: `0 ${isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop} ${
            isMobile ? spacing.sectionMobile : spacing.sectionDesktop
          }`,
        }}
      >
        <div
          style={{
            ...containerStyle,
            display: 'grid',
            gridTemplateColumns: isMobile || isTablet ? '1fr' : '1.5fr 1fr',
            gap: isMobile ? '24px' : '32px',
            alignItems: 'start',
          }}
        >
          {/* Left: Form */}
          <div
            style={{
              backgroundColor: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: radii.card,
              padding: isMobile ? '24px 20px' : '40px',
              boxShadow: shadows.card,
            }}
          >
            {/* Enquiry type toggle */}
            <fieldset style={{ border: 'none', marginBottom: '26px' }}>
              <legend style={{ ...fieldLabelStyle, marginBottom: '10px' }}>
                What can we help with?
              </legend>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                  gap: '10px',
                }}
              >
                {[
                  { id: 'general', label: 'General question' },
                  { id: 'appointment', label: 'Book appointment' },
                ].map((option) => {
                  const selected = inquiryType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleToggleType(option.id)}
                      style={{
                        padding: '12px 16px',
                        borderRadius: radii.button,
                        border: `1.5px solid ${selected ? colors.primary : colors.borderStrong}`,
                        backgroundColor: selected ? colors.primary : colors.bg,
                        color: selected ? '#FFFFFF' : colors.text,
                        fontWeight: 600,
                        fontSize: '15px',
                        cursor: 'pointer',
                        transition: transitions.fast,
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {submittedRecord && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  backgroundColor: colors.successBg,
                  border: `1px solid ${colors.primary}`,
                  borderLeft: `4px solid ${colors.primary}`,
                  borderRadius: radii.input,
                  padding: '16px 18px',
                  marginBottom: '24px',
                  color: colors.primary,
                }}
              >
                <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <div style={{ fontSize: '15px', lineHeight: 1.55 }}>
                  <p style={{ fontWeight: 700, marginBottom: '4px' }}>
                    Thank you, {submittedRecord.name} — your{' '}
                    {submittedRecord.type === 'appointment' ? 'appointment request' : 'question'}{' '}
                    passed validation.
                  </p>
                  <p style={{ color: colors.text }}>
                    This is a frontend demo website, so nothing has actually been sent or saved,
                    and no email was dispatched to {submittedRecord.email}.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label htmlFor="contact-name" style={fieldLabelStyle}>
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange('name')}
                    placeholder="e.g. Sarah Jenkins"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    style={getInputStyle(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" style={errorTextStyle}>
                      <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: '20px',
                  }}
                >
                  <div>
                    <label htmlFor="contact-email" style={fieldLabelStyle}>
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange('email')}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      style={getInputStyle(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" style={errorTextStyle}>
                        <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" style={fieldLabelStyle}>
                      Phone number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={handleChange('phone')}
                      placeholder="0117 496 0000"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      style={getInputStyle(Boolean(errors.phone))}
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" role="alert" style={errorTextStyle}>
                        <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" style={fieldLabelStyle}>
                    {inquiryType === 'appointment'
                      ? 'Symptoms & preferred appointment times'
                      : 'Your message'}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange('message')}
                    placeholder={
                      inquiryType === 'appointment'
                        ? 'Briefly describe what is bothering you, how long it has been going on, and whether mornings, evenings, or Saturdays work best.'
                        : 'Ask us about treatments, access, fees, or whether physiotherapy is right for your problem.'
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    style={{
                      ...getInputStyle(Boolean(errors.message)),
                      resize: 'vertical',
                      minHeight: '132px',
                    }}
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" style={errorTextStyle}>
                      <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: isMobile ? 'stretch' : 'center',
                    justifyContent: 'space-between',
                    gap: '14px',
                    paddingTop: '4px',
                  }}
                >
                  <Button type="submit" variant="primary" size="lg">
                    {inquiryType === 'appointment' ? 'Request appointment' : 'Send question'}
                  </Button>
                  <p style={{ fontSize: '13px', color: colors.textMuted }}>
                    Demo form — validated locally, nothing is sent.
                  </p>
                </div>
              </div>
            </form>
          </div>

          {/* Right: Deep green contact panel */}
          <aside
            aria-label="Clinic contact details"
            style={{
              backgroundColor: colors.primary,
              color: colors.textOnDark,
              borderRadius: radii.card,
              padding: isMobile ? '28px 24px' : '40px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: fonts.heading,
                  fontSize: '26px',
                  fontWeight: 500,
                  color: '#FFFFFF',
                  marginBottom: '8px',
                }}
              >
                Clinic details
              </h2>
              <p style={{ fontSize: '15px', color: colors.textOnDarkMuted, lineHeight: 1.55 }}>
                Sample contact details shown for demonstration. Prefer to speak with someone? Call
                reception during opening hours.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <MapPin size={19} style={{ marginTop: '3px', flexShrink: 0, color: '#E5B29E' }} aria-hidden="true" />
                <div>
                  <p style={{ fontWeight: 600, fontSize: '16px', color: '#FFFFFF' }}>
                    {contactDetails.addressLine1}
                  </p>
                  <p style={{ fontSize: '15px', color: colors.textOnDarkMuted }}>
                    {contactDetails.addressLine2}
                  </p>
                  <p style={{ fontSize: '14px', color: colors.textOnDarkMuted, marginTop: '4px' }}>
                    {contactDetails.parkingNote}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Phone size={19} style={{ flexShrink: 0, color: '#E5B29E' }} aria-hidden="true" />
                <a
                  href={`tel:${contactDetails.phoneHref}`}
                  style={{ fontSize: '17px', fontWeight: 600, color: '#FFFFFF', textDecoration: 'none' }}
                >
                  {contactDetails.phone}
                </a>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Mail size={19} style={{ flexShrink: 0, color: '#E5B29E' }} aria-hidden="true" />
                <a
                  href={`mailto:${contactDetails.email}`}
                  style={{
                    fontSize: '15px',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    wordBreak: 'break-word',
                  }}
                >
                  {contactDetails.email}
                </a>
              </div>
            </div>

            <div
              style={{
                paddingTop: '22px',
                borderTop: '1px solid rgba(250, 247, 242, 0.2)',
              }}
            >
              <h3
                style={{
                  fontFamily: fonts.heading,
                  fontSize: '19px',
                  fontWeight: 500,
                  color: '#FFFFFF',
                  marginBottom: '12px',
                }}
              >
                Opening hours
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '15px' }}>
                {contactDetails.hours.map((entry) => (
                  <li
                    key={entry.days}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <span style={{ color: colors.textOnDarkMuted }}>{entry.days}</span>
                    <span style={{ fontWeight: 600, color: '#FFFFFF' }}>{entry.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                paddingTop: '22px',
                borderTop: '1px solid rgba(250, 247, 242, 0.2)',
              }}
            >
              <p
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: colors.textOnDarkMuted,
                  marginBottom: '12px',
                }}
              >
                Follow the clinic (sample links)
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <PanelSocialLink
                  href={contactDetails.socials.instagram}
                  label="Instagram (sample link)"
                  Icon={FaInstagram}
                />
                <PanelSocialLink
                  href={contactDetails.socials.facebook}
                  label="Facebook (sample link)"
                  Icon={FaFacebookF}
                />
                <PanelSocialLink
                  href={contactDetails.socials.linkedin}
                  label="LinkedIn (sample link)"
                  Icon={FaLinkedinIn}
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Common questions accordion */}
      <section
        style={{
          backgroundColor: colors.bgAlt,
          padding: `${isMobile ? spacing.sectionMobile : spacing.sectionDesktop} ${
            isMobile ? spacing.pagePaddingMobile : spacing.pagePaddingDesktop
          }`,
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <div style={containerStyle}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '0.85fr 1.45fr',
              gap: isMobile ? '28px' : '64px',
              alignItems: 'start',
            }}
          >
            <SectionHeading
              eyebrow="Common questions"
              title="Before your first visit."
              description="Click any question to expand the answer."
              style={{ marginBottom: 0 }}
            />

            <div>
              {faqs.map((item, idx) => (
                <FaqItem
                  key={item.id}
                  item={item}
                  isFirst={idx === 0}
                  isOpen={openFaqId === item.id}
                  onToggle={() =>
                    setOpenFaqId((prev) => (prev === item.id ? null : item.id))
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
