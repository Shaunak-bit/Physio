import heroTreatmentImg from '../assets/hero-treatment.jpg';
import manualTherapyImg from '../assets/service-manual-therapy.jpg';
import clinicWideImg from '../assets/clinic-wide.jpg';
import facilityGymImg from '../assets/facility-gym.jpg';
import facilityRoomImg from '../assets/facility-room.jpg';
import facilityPilatesImg from '../assets/facility-pilates.jpg';
import facilityReceptionImg from '../assets/facility-reception.jpg';
import sportsRehabImg from '../assets/sports-rehab.jpg';
import expert1Img from '../assets/expert-1.jpg';
import expert2Img from '../assets/expert-2.jpg';
import expert3Img from '../assets/expert-3.jpg';
import expert4Img from '../assets/expert-4.jpg';

// Replace these two values to customize the site for your own clinic.
export const clinic = {
  name: 'Bramwell Physiotherapy & Rehabilitation',
  shortName: 'Bramwell',
  city: 'Bristol',
  neighbourhood: 'Clifton Village',
  founded: '2016',
  sampleNotice: 'Sample clinic details, practitioner names, reviews, and figures are shown for demonstration.',
};

export const contactDetails = {
  addressLine1: '18 Bramwell Terrace',
  addressLine2: 'Clifton, Bristol BS8 4LN (sample)',
  phone: '0117 496 0421',
  phoneHref: '+441174960421',
  email: 'reception@bramwellphysio-sample.co.uk',
  hours: [
    { days: 'Mon – Thu', time: '08:00 – 19:30' },
    { days: 'Friday', time: '08:00 – 17:30' },
    { days: 'Saturday', time: '09:00 – 13:00' },
    { days: 'Sunday', time: 'Closed' },
  ],
  parkingNote: 'Two step-free bays behind the terrace and cycle racks by the front gate.',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
  },
};

export const images = {
  heroTreatment: heroTreatmentImg,
  manualTherapy: manualTherapyImg,
  clinicWide: clinicWideImg,
  facilityGym: facilityGymImg,
  facilityRoom: facilityRoomImg,
  facilityPilates: facilityPilatesImg,
  facilityReception: facilityReceptionImg,
  sportsRehab: sportsRehabImg,
};

export const homeHero = {
  eyebrow: 'Clifton Village, Bristol',
  headline: 'Hands-on physiotherapy built around how you actually move.',
  description:
    'Forty-five minute one-to-one appointments with experienced physiotherapists. We listen carefully, explain what is going on in plain language, and give you a plan you can stick to at home.',
  primaryCta: 'Book appointment',
  secondaryCta: 'How we work',
  imageAlt: 'Physiotherapist assessing a patient’s upper back and shoulder mobility in the clinic',
  hoursCardTitle: 'Clinic hours',
};

export const homeIntro = {
  eyebrow: 'Independent care since 2016',
  paragraph:
    'We started Bramwell because too many clinic appointments felt rushed — five minutes with a sheet of photocopied stretches and a quick goodbye. Here, every session is one-to-one in a quiet room or our sunlit movement studio, with enough time to test, treat, and adjust as your recovery progresses.',
  pullQuote:
    'Good physiotherapy does not rely on endless appointments. It gives you clear answers and the confidence to trust your body again.',
  attribution: 'Dr. Hannah Gallagher, Lead Physiotherapist (sample)',
};

export const services = [
  {
    id: 'musculoskeletal',
    number: '01',
    title: 'Back, neck & joint physiotherapy',
    shortDescription:
      'Assessment and hands-on care for persistent lower back pain, stiff necks, shoulder impingements, and knee or hip irritation.',
    duration: '45 min follow-up · 60 min initial',
    image: manualTherapyImg,
    imageAlt: 'Physiotherapist performing gentle manual knee mobilization on a treatment bed',
  },
  {
    id: 'sports-rehab',
    number: '02',
    title: 'Sports injury & running rehab',
    shortDescription:
      'Tendon loading, ligament recovery, and gradual return-to-sport plans for runners, cyclists, swimmers, and weekend club players.',
    duration: '45 min session · gait check available',
    image: sportsRehabImg,
    imageAlt: 'Physiotherapist coaching a patient through a single-leg balance resistance exercise',
  },
  {
    id: 'post-surgical',
    number: '03',
    title: 'Post-surgical rehabilitation',
    shortDescription:
      'Structured recovery after ACL reconstruction, rotator cuff repair, spinal procedures, and hip or knee replacements.',
    duration: '45–60 min progressive sessions',
    image: facilityGymImg,
    imageAlt: 'Bright physiotherapy rehabilitation room with stall bars, mats, and kettlebells',
  },
  {
    id: 'clinical-pilates',
    number: '04',
    title: 'Clinical reformer & mobility sessions',
    shortDescription:
      'Supervised strength and control work using our wooden reformer to support spine health, balance, and long-term injury prevention.',
    duration: '45 min one-to-one studio slot',
    image: facilityPilatesImg,
    imageAlt: 'Wooden clinical Pilates reformer inside a sunlit clinic room',
  },
  {
    id: 'pelvic-health',
    number: '05',
    title: 'Pre- & post-natal recovery',
    shortDescription:
      'Discreet, practical support for pregnancy-related pelvic girdle pain, abdominal separation, and returning safely to exercise.',
    duration: '60 min private consultation',
    image: facilityRoomImg,
    imageAlt: 'Calm private physiotherapy consultation room with oak desk and treatment bed',
  },
];

export const approachSteps = [
  {
    step: 'Step 01',
    title: 'Assess',
    description:
      'We take a full history, watch how you move, and run targeted strength and joint tests so we identify the driver of your symptoms rather than just the sore spot.',
  },
  {
    step: 'Step 02',
    title: 'Treat',
    description:
      'Sessions combine hands-on joint mobilization, soft tissue therapy, or taping where helpful, paired with a small number of specific exercises you can manage at home.',
  },
  {
    step: 'Step 03',
    title: 'Recover',
    description:
      'As pain settles, we build real-world strength and load tolerance inside our movement room, spacing appointments further apart until you no longer need us.',
  },
];

export const specializations = [
  'Persistent lower back & sciatica',
  'Rotator cuff & frozen shoulder',
  'Runner’s knee & Achilles tendinopathy',
  'Post-ACL & meniscus reconstruction',
  'Neck tension & desk-related headaches',
  'Total hip & knee replacement rehab',
  'Pregnancy & postnatal pelvic health',
  'Balance & falls prevention for older adults',
];

export const experts = [
  {
    id: 'hannah-gallagher',
    name: 'Dr. Hannah Gallagher',
    qualification: 'BSc (Hons), MSc Manual Therapy · HCPC (sample)',
    speciality: 'Musculoskeletal & spinal care',
    experience: '14 years in NHS & private practice',
    registration: 'HCPC & CSP (sample)',
    image: expert1Img,
    bio: 'Hannah founded the clinic after eight years working in complex spinal outpatient services. She combines calm, clear explanations with targeted manual therapy and graded exercise for long-standing back, neck, and shoulder problems.',
  },
  {
    id: 'rohan-kulkarni',
    name: 'Rohan Kulkarni',
    qualification: 'BSc Physiotherapy, PgDip Sports Med (sample)',
    speciality: 'Sports injuries & tendon rehab',
    experience: '10 years with runners & club athletes',
    registration: 'HCPC & CSP (sample)',
    image: expert2Img,
    bio: 'Rohan looks after runners, rowers, and amateur team players across Bristol. He focuses on honest timelines, force-and-load progressions, and helping injured athletes keep training around a problem safely while it heals.',
  },
  {
    id: 'claire-bennett',
    name: 'Claire Bennett',
    qualification: 'BSc Physiotherapy, APPI Certified (sample)',
    speciality: 'Pelvic health & clinical Pilates',
    experience: '12 years in women’s health & rehab',
    registration: 'HCPC & POGP (sample)',
    image: expert3Img,
    bio: 'Claire leads our postnatal and reformer studio sessions. Patients appreciate her unhurried, pragmatic style when navigating pregnancy pain, caesarean recovery, or returning to running and strength training.',
  },
  {
    id: 'nadia-rahman',
    name: 'Dr. Nadia Rahman',
    qualification: 'BSc (Hons), MSc Orthopaedic Rehab (sample)',
    speciality: 'Post-surgical & older adult mobility',
    experience: '11 years in orthopaedic wards & clinics',
    registration: 'HCPC & CSP (sample)',
    image: expert4Img,
    bio: 'Nadia specialises in post-operative knee, hip, and shoulder recovery as well as steady balance rebuilding for older adults. She coordinates closely with local orthopaedic surgeons and GPs when needed.',
  },
];

export const testimonials = [
  {
    id: 't1',
    featured: true,
    quote:
      'After two years of lower back stiffness I had stopped gardening and avoided long walks. Hannah explained why my flare-ups kept happening and gave me three straightforward exercises instead of a page of twenty. Six weeks later I walked the whole Avon Gorge loop comfortably.',
    name: 'Martin E. (sample review)',
    context: 'Lower back rehabilitation · Clifton',
  },
  {
    id: 't2',
    featured: false,
    quote:
      'Rohan got me through a stubborn Achilles injury without telling me to hang up my trainers altogether. Every tweak to my weekly mileage made sense.',
    name: 'Priya S. (sample review)',
    context: 'Running tendon rehab · Redland',
  },
  {
    id: 't3',
    featured: false,
    quote:
      'Nadia reviewed my notes with my surgeon before our first session after knee replacement. Calm, encouraging, and never rushed.',
    name: 'Graham W. (sample review)',
    context: 'Post-surgical knee care · Westbury',
  },
];

export const facilities = [
  {
    id: 'studio',
    title: 'Daylight rehabilitation studio',
    caption: 'Equipped with oak stall bars, kettlebells, resistance cables, and open floor space for real movement testing.',
    image: facilityGymImg,
    imageAlt: 'Sunlit physiotherapy exercise studio with wooden stall bars and kettlebells',
  },
  {
    id: 'rooms',
    title: 'Quiet private treatment rooms',
    caption: 'Three sound-insulated rooms with natural daylight, adjustable plinths, and space for unhurried conversation.',
    image: facilityRoomImg,
    imageAlt: 'Private physiotherapy consultation room with charcoal treatment plinth and oak desk',
  },
  {
    id: 'reformer',
    title: 'Clinical reformer corner',
    caption: 'One-to-one guided Pilates sessions tailored for spine control, hip stability, and postnatal strength.',
    image: facilityPilatesImg,
    imageAlt: 'Maple-wood Pilates reformer machine in a quiet sunlit room',
  },
  {
    id: 'reception',
    title: 'Step-free reception area',
    caption: 'Ground-floor access directly from the terrace with a bright wooden welcome desk and space for buggies or walking aids.',
    image: facilityReceptionImg,
    imageAlt: 'Light-wood clinic reception desk inside a bright welcome area',
  },
];

export const aboutFacts = [
  { value: '2016', label: 'Year established in Clifton (sample)' },
  { value: '45 min', label: 'Standard one-to-one follow-up slot' },
  { value: '4', label: 'Chartered physiotherapists on site (sample)' },
  { value: '3,400+', label: 'Local patients treated since opening (sample)' },
];

export const missionVision = {
  mission: {
    eyebrow: 'Our mission',
    title: 'Practical care that respects your time.',
    body: 'We aim to take the guesswork out of injury and pain. Every patient leaves their first appointment understanding what we found, roughly how long recovery usually takes, and what they can do themselves between sessions.',
  },
  vision: {
    eyebrow: 'Our vision',
    title: 'A neighbourhood clinic people rely on for the long term.',
    body: 'Rather than growing into a high-volume chain, we plan to stay small and personal — a calm local place where families, runners, desk workers, and older neighbours all see the same clinician from first visit to discharge.',
  },
};

export const treatmentMethods = [
  {
    id: 'manual',
    eyebrow: 'Hands-on treatment',
    title: 'Manual therapy & joint mobilization',
    description:
      'When a stiff joint or guarded muscle is making everyday movement miserable, gentle targeted hands-on work can create an immediate window of comfort. We always pair manual therapy with active movement so the improvement actually lasts once you leave the room.',
    points: [
      'Spinal and peripheral joint mobilization',
      'Targeted soft tissue release and myofascial work',
      'Athletic taping when short-term support helps',
    ],
    image: manualTherapyImg,
    imageAlt: 'Hands-on knee mobilization inside the treatment room',
  },
  {
    id: 'exercise',
    eyebrow: 'Active rehabilitation',
    title: 'Graded strength & sports return plans',
    description:
      'Long-term recovery comes from gradually rebuilding what your tissues can tolerate. Whether you want to carry shopping comfortably or return to Saturday morning parkrun, we progress simple exercises week by week using load and clear benchmarks.',
    points: [
      'Individualized tendon and ligament loading programs',
      'Single-leg balance and running gait feedback',
      'Short, realistic home routines (usually 3–5 movements)',
    ],
    image: sportsRehabImg,
    imageAlt: 'Physiotherapist guiding a balance and resistance band exercise',
  },
  {
    id: 'post-op',
    eyebrow: 'Orthopaedic & spine',
    title: 'Post-surgical & mobility rehabilitation',
    description:
      'Recovering from surgery feels much less daunting with steady guidance. We work from your consultant’s protocol, monitor swelling and range of motion closely, and help you move safely from early crutches through to full daily confidence.',
    points: [
      'ACL, meniscus, and rotator cuff recovery milestones',
      'Hip and knee replacement strength progression',
      'Direct progress notes shared with your GP or surgeon on request',
    ],
    image: facilityGymImg,
    imageAlt: 'Rehabilitation studio with stall bars and light strength equipment',
  },
  {
    id: 'clinical-pilates',
    eyebrow: 'Control & women’s health',
    title: 'Clinical reformer & postnatal rehab',
    description:
      'Our private reformer area allows low-impact, spring-supported resistance work that is especially helpful for persistent back pain, joint hypermobility, or rebuilding core and pelvic floor control after pregnancy.',
    points: [
      'Supervised one-to-one sessions tailored by a physiotherapist',
      'Safe pacing for pelvic girdle pain and diastasis recti',
      'Smooth transition back to regular gym classes or running',
    ],
    image: facilityPilatesImg,
    imageAlt: 'Clinical reformer equipment in soft natural daylight',
  },
];

export const whyChooseUs = [
  'Consistent one-to-one care with the same physiotherapist at every visit.',
  'Full 60-minute initial assessments with time for questions and plain-English answers.',
  'No locked-in treatment packages or unnecessary repeat appointments.',
  'Ground-floor step-free treatment rooms and two accessible parking bays.',
  'Evening and Saturday morning slots designed around work and family schedules.',
  'Clear digital exercise notes sent after your session so nothing is forgotten.',
];

export const faqs = [
  {
    id: 'referral',
    question: 'Do I need a GP referral before booking?',
    answer:
      'No. You can book directly with our clinic without seeing your GP first. If your assessment shows you need imaging or a specialist opinion, we will write a clear letter to your doctor with your permission.',
  },
  {
    id: 'wear',
    question: 'What should I wear to my first appointment?',
    answer:
      'Wear loose, comfortable clothing you can move easily in. For knee, hip, or ankle issues, bringing a pair of shorts is helpful; for shoulders or neck, a vest top works well. We also have spare gowns and towels in every room.',
  },
  {
    id: 'first-visit',
    question: 'What happens during a 60-minute initial assessment?',
    answer:
      'We spend the first part talking through your symptoms, work, exercise, and goals. Then we assess your movement, strength, and joint mobility, begin appropriate hands-on treatment where helpful, and agree on a clear plan for the next few weeks.',
  },
  {
    id: 'insurance',
    question: 'Do you accept private medical insurance?',
    answer:
      'In this sample clinic, receipts are provided after each session for self-pay reimbursement. When replacing this with your real clinic details, update this note with the insurers you are registered with.',
  },
  {
    id: 'cancel',
    question: 'Can I reschedule or cancel an appointment?',
    answer:
      'Yes. We ask for at least 24 hours’ notice so we can offer the slot to someone waiting for an earlier appointment. Call reception or reply to your confirmation email to move a time.',
  },
];
