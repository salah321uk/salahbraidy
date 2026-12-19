/**
 * ============================================================================
 *  SITE CONTENT: the ONE file to edit for all text on the website
 * ============================================================================
 *
 *  How to edit:
 *   - Change any text between quotes ' ' and save. The site rebuilds itself.
 *   - Keep the quotes and commas. For an apostrophe inside text, use the
 *     curly one (’) as in the existing copy.
 *   - Lines marked  // DEMO – CONFIRM WITH CLIENT  are placeholders that must
 *     be checked with Dr Breidi before launch. Items with `demo: true` show a
 *     small "Demo" tag on the site while SHOW_DEMO_LABELS is true.
 *
 *  Photos:   drop files into src/assets/photos/ (see section 2b and PHOTOS.md)
 *  Articles: src/content/insights/*.md
 *  Colours and fonts: src/styles/global.css
 * ============================================================================
 */

/* ---------------------------------------------------------------------------
 * 1. GLOBAL SWITCHES
 * ------------------------------------------------------------------------- */

/**
 * Show small "Demo" tags next to unconfirmed content, and show the empty photo
 * spaces with their file names. Set to false for launch: missing photos are
 * then hidden automatically.
 */
export const SHOW_DEMO_LABELS = true;

/** Optional, cookie-free analytics (Plausible). Off by default, so no cookie banner is needed. */
export const analytics = {
  plausibleEnabled: false,
  plausibleDomain: '', // e.g. 'salahbreidi.co.uk'
  plausibleScript: 'https://plausible.io/js/script.js',
};

/* ---------------------------------------------------------------------------
 * 2. IDENTITY & CONTACT
 * ------------------------------------------------------------------------- */

export const person = {
  name: 'Dr Salah Breidi',
  fullName: 'Salah Breidi',
  publicationName: 'Salah Eddine Breidi',
  firstName: 'Salah',
  surnameRef: 'Dr Breidi',
  postNominals: 'PhD, FRSC, FIBMS, HCPC, ERT',
  initials: 'SB',
  jobTitle: 'Forensic Toxicology Expert & Laboratory Consultant',
  promise:
    'Independent expert evidence and scientific consultancy on drugs, alcohol and laboratory quality.',
  location: 'Bath, England',
  coverage: 'Working across the UK and internationally',
  /** Path inside /public to the CV PDF. */
  cv: 'cv/salah-breidi-cv.pdf', // DEMO – CONFIRM WITH CLIENT (placeholder PDF)
  cvIsDemo: true,
};

export const contact = {
  email: 'salahbraidy@hotmail.co.uk',
  emailIsDemo: false,
  phone: '+44 7590 036466', // leave '' to hide
  linkedin: 'https://www.linkedin.com/in/salah-eddine-breidi-expert-frsc-fibms-hcpc/',
  location: 'Bath, England. Instructed across the UK and internationally.',
  responseTime: 'Usually a reply the same working day',
  responseTimeIsDemo: false,
  /**
   * Contact form. Enquiries go to the Cloudflare Pages Function in
   * functions/api/contact.ts, which emails them through Resend.
   * Secrets (RESEND_API_KEY, TURNSTILE_SECRET_KEY) live in Cloudflare, never here.
   *  - formEnabled: false = demo mode (the form validates but sends nothing).
   *    Set to true once Resend is set up in Cloudflare (see README).
   *  - turnstileSiteKey: the public Cloudflare Turnstile site key (spam check).
   *    Leave '' to run without Turnstile.
   */
  formEnabled: false, // DEMO – switch on once Resend is set up
  turnstileSiteKey: '',
};

/** Local information for /bath/, the shared location markup and text summaries.
 * The coordinates identify Bath city centre only, never an office or clinic.
 */
export const bath = {
  path: '/bath/',
  link: 'Services in Bath',
  city: 'Bath',
  region: 'Somerset',
  country: 'GB',
  centre: { latitude: 51.3811, longitude: -2.359 },
  title: 'Forensic toxicology services in Bath',
  description: 'Contact Dr Salah Breidi in Bath, Somerset, for independent toxicology reports, expert witness evidence, laboratory consultancy and training for legal teams.',
  intro: 'Dr Salah Breidi is a forensic toxicologist and expert witness based in Bath, Somerset. He interprets drug and alcohol results for courts, advises testing laboratories and trains legal teams. He accepts instructions across the UK and internationally.',
  enquiry: 'Discuss an instruction',
  contactTitle: 'Contact Dr Breidi',
  privacy: 'Please leave names, case papers and confidential information out of your first enquiry.',
  instructions: 'What to include in a first enquiry',
  briefs: {
    expertWitness: 'Give the type of proceedings, the sample tested and the question in dispute. For a second opinion, identify the conclusion you want reviewed. Include the report deadline and any separate hearing date.',
    consultancy: 'Describe the laboratory, the sites involved and the service you want to review. If you are preparing for assessment, include the standard, proposed scope and target date.',
    training: 'Tell Dr Breidi who will attend, what kind of reports they read and what you want the team to learn. Include the approximate group size and preferred dates.',
  },
  hearing: {
    heading: 'Preparing for a hearing in Bath',
    text: 'If your hearing notice names Bath Law Courts, use the official court listing to check the venue and contact details. Send case administration questions to the court. Direct questions about the scientific evidence to the expert through the instructing legal team.',
    points: [
      'Check whether the instruction calls for a written report, answers to questions, attendance at the hearing or a combination.',
      'Give the date the report is needed, allowing for any time the legal team needs to consider it before the hearing.',
      'If attendance is required, include the hearing date, expected duration and any direction about appearing in person or by video link.',
    ],
    source: { label: 'Bath Law Courts on GOV.UK', href: 'https://www.find-court-tribunal.service.gov.uk/courts/bath-law-courts-civil-family-and-magistrates' },
  },
  caseTitle: 'Toxicology evidence by case type',
  questions: 'Questions about working with Dr Breidi',
  faqs: [
    {
      id: 'outside-bath',
      q: 'Can a solicitor outside Bath instruct Dr Breidi?',
      a: 'Yes. Dr Breidi is based in Bath and accepts instructions from across the UK and internationally. For a proposed hearing, include the location and any directions about attendance when asking about availability.',
    },
    {
      id: 'review',
      q: 'Can Dr Breidi review a report from another laboratory?',
      a: 'Yes. An independent review can address sample identification, testing methods, reporting cut-offs and whether the findings support the original opinion. Start by identifying the particular result or conclusion in dispute.',
    },
    {
      id: 'fees',
      q: 'What happens before an expert report is commissioned?',
      a: 'Dr Breidi checks for conflicts and provides a written fee estimate and a proposed timetable. He accepts both legal aid and privately funded instructions. The amount of material and the questions affect the estimate.',
    },
    {
      id: 'credentials',
      q: 'Where can I check Dr Breidi’s qualifications and research?',
      a: 'Dr Breidi holds a PhD in Toxicology from Kingston University. His profile lists professional registrations, fellowships and publications. Some research is indexed under the name Salah Eddine Breidi.',
    },
  ],
  profile: 'View qualifications and publications',
  research: 'Selected research',
  topics: {
    '10.34297/AJBSR.2019.03.000623': 'PEth and other alcohol biomarkers',
    '10.19080/OAJT.2017.01.555560': 'False positive results in hair testing',
    '10.1155/2012/907893': 'Drug analysis in human hair by GC-MS',
  } as Record<string, string>,
};

/** Optional credit in the footer. Leave label '' to hide it. */
export const credit = { label: '', url: '' };

/* ---------------------------------------------------------------------------
 * 2b. PHOTOS
 *
 *  Each entry is one photo space on the site. To add a photo:
 *    1. Name the file exactly as `file` (any of .jpg .jpeg .png .webp)
 *    2. Put it in  src/assets/photos/
 *    3. Save. The empty space is replaced by the photo, resized and
 *       compressed automatically for mobile.
 *  `alt` is read aloud by screen readers. `brief` describes the photo to take.
 *  Full guide with sizes: PHOTOS.md
 * ------------------------------------------------------------------------- */

export const photos = {
  heroLab: {
    file: 'hero-lab',
    ratio: 'wide',
    alt: '',
    brief: 'A softly focused laboratory, used as an illustrative backdrop.',
    where: 'Home page, behind the portrait',
  },
  headshot: {
    file: 'headshot',
    ratio: 'portrait', // tall, 4:5
    alt: 'Dr Salah Breidi',
    brief:
      'A professional portrait of Dr Breidi from the chest up. Dark suit, plain light or soft grey background, natural light, a calm friendly expression, looking at the camera.',
    where: 'Home page top, About page, article author box',
  },
  laboratory: {
    file: 'home-laboratory',
    ratio: 'portrait',
    alt: 'A modern toxicology laboratory',
    brief:
      'Dr Breidi in a real laboratory, in a white lab coat, next to an instrument such as a mass spectrometer. Bright, clean and natural. Not posed with coloured liquids.',
    where: 'Home page, “Why instruct Dr Breidi” section',
  },
  expertWitness: {
    file: 'service-expert-witness',
    ratio: 'landscape', // wide, 3:2
    alt: 'Reading glasses and a black and gold pen resting on paperwork',
    brief:
      'A desk with a printed report, a pen and reading glasses, seen from above or the side. Calm, tidy and well lit. Dr Breidi’s hands can be in the picture. No real case names visible.',
    where: 'Home service card and Expert Witness page top',
  },
  consultancy: {
    file: 'service-consultancy',
    ratio: 'landscape',
    alt: 'Laboratory instruments in a modern testing laboratory',
    brief:
      'Inside a modern, tidy laboratory: instruments, sample racks or a scientist at work. Clean white and steel tones, soft light. No company logos visible.',
    where: 'Home service card and Laboratory Consultancy page top',
  },
  training: {
    file: 'service-training',
    ratio: 'landscape',
    alt: 'A room set up for a professional training session',
    brief:
      'Dr Breidi presenting to a small group, or speaking to camera at a desk for a webinar. Professional room, slides blurred in the background.',
    where: 'Home service card and Training page top',
  },
  aboutWorking: {
    file: 'about-working',
    ratio: 'wide', // very wide, 21:9
    alt: 'Laboratory equipment on a bench',
    brief:
      'A wide photo of Dr Breidi at work: reading documents at a desk, or walking through a laboratory. Relaxed and natural, not looking at the camera.',
    where: 'About page, between the biography and the career history',
  },
  bath: {
    file: 'contact-bath',
    ratio: 'landscape',
    alt: 'The city of Bath',
    brief:
      'A calm view of Bath: the Royal Crescent, the honey coloured stone streets or Pulteney Bridge. Soft daylight. Your own photo or one you have a licence for.',
    where: 'Bath services page and contact page',
  },
  insightBrorphine: {
    file: 'insight-brorphine',
    ratio: 'landscape',
    alt: 'Sample vials in a laboratory rack',
    brief:
      'Close up of small sample vials in a rack in a laboratory, shallow focus, cool white light. No drugs or powders shown.',
    where: 'Article: Brorphine and the ‘orphine’ class',
  },
  insightNitrousOxide: {
    file: 'insight-nitrous-oxide',
    ratio: 'landscape',
    alt: 'A quiet road at dusk',
    brief:
      'A quiet British road at dusk with soft car lights, slightly blurred. No people or number plates visible.',
    where: 'Article: Nitrous oxide roadside testing',
  },
  insightExpertReport: {
    file: 'insight-expert-report',
    ratio: 'landscape',
    alt: 'A printed report with highlighted text',
    brief:
      'A printed report on a desk with a few lines highlighted and a pen beside it. Neutral colours, no readable names.',
    where: 'Article: How to read a toxicology expert report',
  },
} as const;

export type PhotoName = keyof typeof photos;

/* ---------------------------------------------------------------------------
 * 3. NAVIGATION
 * ------------------------------------------------------------------------- */

export const nav = {
  home: { label: 'Home', href: '/' },
  homeSuffix: 'home page',
  mainLabel: 'Main',
  mobileLabel: 'Mobile',
  call: 'Call Dr Breidi',
  specialty: 'Forensic Toxicology',
  servicesLabel: 'Services',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  services: [
    {
      label: 'Expert Witness',
      href: '/expert-witness/',
      description: 'Toxicology reports and evidence for court',
    },
    {
      label: 'Laboratory Consultancy',
      href: '/consultancy/',
      description: 'ISO 15189, quality and laboratory strategy',
    },
    {
      label: 'Training & CPD',
      href: '/training/',
      description: 'CPD webinars and in-house training',
    },
  ],
  main: [
    { label: 'About', href: '/about/' },
    { label: 'Guides', href: '/guides/' },
    { label: 'Insights', href: '/insights/' },
  ],
  /** Extra links shown in the footer. */
  resources: [{ label: 'Glossary', href: '/glossary/' }, { label: 'Contact', href: '/contact/' }],
  cta: { label: 'Get in touch', href: '/contact/' },
};

/* ---------------------------------------------------------------------------
 * 4. SEO: page titles (about 50 to 60 characters) and descriptions (140 to 160)
 * ------------------------------------------------------------------------- */

export const seo = {
  siteName: 'Dr Salah Breidi, Forensic Toxicology',
  titleSuffix: ' | Dr Salah Breidi',
  locale: 'en_GB',
  twitterHandle: '', // optional, e.g. '@handle'
  defaultImage: 'images/og-image.png',
  /**
   * Let Google, Bing and AI search tools index the site. It stays off while
   * demo labels are on, so placeholder content (demo email, demo quotes) is
   * never indexed under Dr Breidi’s name. It turns on automatically at launch.
   */
  allowIndexing: !SHOW_DEMO_LABELS,
  /** Search Console and Bing Webmaster Tools verification codes (content="..." value only). */
  verification: { google: '', bing: '' },
  /** Topics he is known for (structured data and AI search summaries). */
  knowsAbout: [
    'Forensic toxicology',
    'Expert witness evidence',
    'Hair drug and alcohol testing',
    'Drug, alcohol and DNA testing for the legal sector',
    'Analytical chemistry',
    'LC-MS/MS',
    'GC-MS',
    'Method validation',
    'Chain of custody',
    'ISO 15189',
    'ISO 22870',
    'Laboratory quality management',
    'Segmental hair strand testing',
    'Nail drug testing',
    'Alcohol biomarkers (EtG, FAEE, PEth, CDT)',
    'Drink and drug driving toxicology',
    'Back calculation of blood alcohol',
    'Post-mortem toxicology',
    'New psychoactive substances',
    'Family Court expert evidence',
  ],
  pages: {
    home: {
      title: 'Toxicology Expert Witness, Bath UK | Dr Salah Breidi',
      description:
        'Dr Salah Breidi is a forensic toxicology expert witness based in Bath, providing independent toxicology reports for UK courts and ISO 15189 laboratory consultancy.',
    },
    expertWitness: {
      title: 'Toxicology Expert Witness & Expert Reports',
      description:
        'Independent toxicology expert reports for criminal, civil and family proceedings. Interpretation of hair, blood and urine drug and alcohol tests for UK courts.',
    },
    consultancy: {
      title: 'Toxicology Laboratory Consultancy & ISO 15189',
      description:
        'Toxicology laboratory consultancy covering ISO 15189 readiness, point-of-care testing, quality systems, method validation, chain of custody and laboratory growth.',
    },
    training: {
      title: 'Toxicology Training & CPD for Legal Teams',
      description:
        'CPD accredited training for solicitors, barristers and local authorities on reading toxicology expert reports and on drug, alcohol and DNA evidence.',
    },
    about: {
      title: 'About Dr Salah Breidi, Forensic Toxicologist',
      description:
        'Forensic toxicologist, expert witness and former laboratory director. PhD in Toxicology, FRSC, FIBMS, HCPC registered and European Registered Toxicologist.',
    },
    insights: {
      title: 'Insights on Forensic Toxicology',
      description:
        'Commentary on emerging drugs, roadside testing and toxicology evidence for legal professionals, written by forensic toxicologist Dr Salah Breidi.',
    },
    glossary: {
      title: 'Forensic Toxicology Glossary: Terms Explained',
      description:
        'Plain English definitions of forensic toxicology terms used in expert reports, from EtG and PEth to LC-MS/MS, cut-offs and chain of custody.',
    },
    contact: {
      title: 'Contact & Instruct Dr Salah Breidi',
      description:
        'Instruct a forensic toxicology expert witness or ask about laboratory consultancy and training. Based in Bath and working across the UK.',
    },
    privacy: {
      title: 'Privacy Policy',
      description:
        'How personal data sent through this website is collected, used and stored under UK GDPR, and how to exercise your rights.',
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you were looking for could not be found.',
    },
  },
};

/* ---------------------------------------------------------------------------
 * 5. HOME PAGE
 * ------------------------------------------------------------------------- */

export const home = {
  hero: {
    eyebrow: 'Independent forensic toxicologist',
    role: 'Expert witness &',
    speciality: 'laboratory consultant',
    description: 'Dr Breidi explains what drug and alcohol tests can show and where the evidence is uncertain. He prepares reports for UK courts, advises laboratories and trains legal teams.',
    primaryCta: { label: 'Discuss a case', href: '/contact/?service=expert-witness' },
    secondaryCta: { label: 'Explore services', href: '#services' },
    note: 'Bath, UK · Working internationally',
  },
  trustLabel: 'Experience, funding and response times',
  trust: [
    { icon: 'award', title: '15+ years', text: 'In forensic and analytical science' },
    { icon: 'landmark', title: 'UK courts', text: 'Reports and oral evidence' },
    { icon: 'scale', title: 'Legal aid accepted', text: 'Private instructions welcome' },
    { icon: 'clock', title: 'Same working day', text: 'Usual response to enquiries' },
  ],
  servicesIntro: {
    title: 'Areas of expertise',
  },
  profileLink: 'Read the full profile',
  insightsLink: 'All insights',
  why: {
    eyebrow: 'Why instruct Dr Breidi',
    title: 'From the laboratory to the courtroom',
    text: 'Dr Breidi has run toxicology laboratories and given evidence on their results in court. He knows how a result is produced, and how it should be explained.',
    points: [
      {
        title: 'Court experience',
        text: 'Expert witness at the UK High Court, Magistrates’ Courts and Family Courts, with thousands of toxicology cases investigated and reported.',
      },
      {
        title: 'Laboratory leadership',
        text: 'Former Laboratory Director, Toxicology Director and General Manager of forensic services, working to ISO 15189 and ISO 22870.',
      },
      {
        title: 'Academic depth',
        text: 'A PhD in Toxicology and nine years lecturing in analytical and physical chemistry at Kingston University.',
      },
      {
        title: 'International certification',
        text: 'Certified forensic scientist with Justice Rapid Response and the International Association of Forensic Sciences.',
      },
    ],
  },
  credentialsTitle: 'Qualifications and professional bodies',
  testimonialsIntro: {
    title: 'Comments on Dr Breidi’s evidence',
  },
  insightsIntro: {
    title: 'Latest insights',
    text: 'Short, practical notes on emerging drugs, testing and evidence.',
  },
};

/* ---------------------------------------------------------------------------
 * 6. SERVICE OVERVIEW CARDS (home page)
 * ------------------------------------------------------------------------- */

export const services = [
  {
    id: 'expertWitness',
    icon: 'scale',
    photo: 'expertWitness' as const,
    title: 'Expert Witness',
    href: '/expert-witness/',
    text: 'Independent reports, reviews of test results and oral evidence for courts and tribunals.',
    cta: 'Expert witness services',
  },
  {
    id: 'consultancy',
    icon: 'microscope',
    photo: 'consultancy' as const,
    title: 'Laboratory Consultancy',
    href: '/consultancy/',
    text: 'Support for testing laboratories preparing for assessment, reviewing methods or adding services.',
    cta: 'Laboratory support',
  },
  {
    id: 'training',
    icon: 'graduation',
    photo: 'training' as const,
    title: 'Training & CPD',
    href: '/training/',
    text: 'Accredited CPD webinars and in-house training for legal teams working with toxicology evidence.',
    cta: 'Courses and webinars',
  },
] as const;

/* ---------------------------------------------------------------------------
 * 7. EXPERT WITNESS PAGE
 * ------------------------------------------------------------------------- */

export const expertWitness = {
  hero: {
    eyebrow: 'Expert witness services',
    title: 'Toxicology expert witness for UK courts',
    text: 'Dr Breidi interprets drug and alcohol results for criminal, civil and family proceedings and tribunals. Each report explains how the tests were carried out and what conclusions the evidence supports.',
    cta: { label: 'Discuss a case', href: '/contact/?service=expert-witness' },
    photo: 'expertWitness' as const,
  },
  audience: {
    title: 'Who instructs Dr Breidi',
    items: [
      { title: 'Solicitors', text: 'Family, criminal, civil and regulatory practitioners.' },
      { title: 'Barristers', text: 'Counsel who need a clear view of the science before conference or trial.' },
      { title: 'Local authorities', text: 'Children’s services and legal teams in care and child protection cases.' },
      { title: 'Courts and tribunals', text: 'Single joint expert appointments and court directed instructions.' },
    ],
  },
  services: {
    title: 'What is provided',
    intro: 'Every report sets out the evidence, the method and the reasoning, so the court can follow how each opinion was reached.',
    items: [
      {
        icon: 'file-text',
        title: 'Toxicology expert reports',
        text: 'Reports for criminal, civil and family proceedings and tribunals, prepared in line with the expert’s duty to the court.',
      },
      {
        icon: 'test-tubes',
        title: 'Drug and alcohol test interpretation',
        text: 'What results from hair, blood, urine, nail and oral fluid tests can show, and what they cannot.',
      },
      {
        icon: 'file-search',
        title: 'Review of other experts’ reports',
        text: 'A careful review of toxicology reports and laboratory data produced by others, including methods, cut-offs and conclusions.',
      },
      {
        icon: 'list-checks',
        title: 'Addendum reports and written questions',
        text: 'Addendum reports on new evidence, and prompt, considered answers to written questions from the parties.',
      },
      {
        icon: 'landmark',
        title: 'Court attendance and oral evidence',
        text: 'Attendance at hearings in person or by video link, and at experts’ meetings.',
      },
    ],
  },
  caseAreas: {
    title: 'Expert witness case areas',
    label: 'For legal teams',
    intro: 'Dr Breidi accepts private and legal aid instructions. You receive a written fee estimate and a proposed timetable before you decide whether to instruct him.',
    processLink: 'How to instruct Dr Breidi',
    sidebar: 'Instructing Dr Breidi',
    helpTitle: 'How Dr Breidi can help',
    audienceTitle: 'Usually instructed by',
    othersTitle: 'Other case areas',
    allServices: 'All expert witness services',
  },
  process: {
    title: 'How to instruct Dr Breidi',
    intro: 'If a hearing is close, include the date in your first message. Dr Breidi usually replies the same working day.',
    steps: [
      {
        title: 'Enquiry',
        text: 'Send a short outline of the case, the questions for the expert and any hearing dates. Please leave out confidential details at this stage.',
      },
      {
        title: 'Conflict check and quote',
        text: 'A conflict check is carried out, and you receive a written fee estimate and a realistic timetable.',
      },
      {
        title: 'Instruction and bundle',
        text: 'Once agreed, send the letter of instruction, the bundle and the laboratory documents.',
      },
      {
        title: 'Report delivered',
        text: 'The report is delivered by the date agreed at instruction. Depending on complexity, a report takes from around two hours to more than 20 hours of expert work.',
      },
    ],
  },
  fees: {
    title: 'Fees and funding',
    text: 'Fees depend on the questions and the amount of material to review. Dr Breidi provides a written estimate for both legal aid and privately funded cases.',
    request: 'Request a fee estimate',
  },
  faqTitle: 'Common questions',
  cta: {
    title: 'Discuss a case with Dr Breidi',
    text: 'Send a short outline, your questions and any hearing dates. Please leave out confidential details at this stage.',
    primary: { label: 'Make an enquiry', href: '/contact/?service=expert-witness' },
    secondary: { label: 'Common questions', href: '#faq' },
  },
};

/** FAQs on the Expert Witness page (also output as FAQPage structured data). */
export const faqs = [
  {
    q: 'How do I instruct Dr Breidi?',
    a: 'Use the contact form or send an email with a short summary of the case, the type of proceedings, the questions you need answered and any hearing dates. You will receive a conflict check, a fee estimate and a timetable before any work starts.',
  },
  {
    q: 'How quickly will I hear back?',
    a: 'Dr Breidi usually replies to new enquiries the same working day. If a hearing date is close, please say so in your first message.',
  },
  {
    q: 'What documents are needed?',
    a: 'Usually the letter of instruction, the relevant court order, the laboratory reports and, where available, the underlying data such as chain of custody forms and the laboratory’s cut-offs and accreditation details. A list for your case can be provided.',
  },
  {
    q: 'How long does a report take?',
    a: 'It depends on the size of the bundle and the questions asked. A straightforward report may need around two hours of expert work, and a complex case 20 hours or more. A delivery date is agreed with you before you instruct.',
  },
  {
    q: 'Do you accept legal aid instructions?',
    a: 'Yes. Both legal aid funded and privately funded instructions are accepted. A written fee estimate is provided before any work starts.',
  },
  {
    q: 'Can you attend court remotely?',
    a: 'Yes. Dr Breidi gives evidence in court in person or by video link, as the court directs.',
  },
  {
    q: 'How is confidentiality handled?',
    a: 'Case papers are kept strictly confidential and used only for the instruction. Please do not send case details through the website form. Secure transfer is arranged once you instruct.',
    demo: true, // DEMO – CONFIRM WITH CLIENT
  },
];


/* ---------------------------------------------------------------------------
 * 7b. CASE AREA PAGES (/expert-witness/<slug>/)
 *
 *  One page per case area Dr Breidi confirmed. Each targets the searches
 *  solicitors make ("hair strand testing expert witness" and so on) and has
 *  its own FAQ structured data. General science and procedure only: no case
 *  outcomes, clients or statistics.
 * ------------------------------------------------------------------------- */

export interface CaseAreaPage {
  slug: string;
  icon: string;
  /** Short name used in lists and breadcrumbs. */
  label: string;
  seoTitle: string;
  seoDescription: string;
  serviceType: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** Who usually instructs in this area. */
  audience: string[];
  sections: { title: string; paragraphs: string[]; points?: string[] }[];
  /** What Dr Breidi can help with in this area. */
  help: string[];
  faqs: { q: string; a: string }[];
}

export const caseAreaPages: CaseAreaPage[] = [
  {
    slug: 'family-law-hair-strand-testing',
    icon: 'baby',
    label: 'Family law and child custody',
    seoTitle: 'Hair Strand Testing Expert Witness, Family Court',
    seoDescription:
      'Independent toxicology expert reports for care and private law proceedings: hair strand, nail, blood and alcohol test results explained for the Family Court.',
    serviceType: 'Toxicology expert witness for family proceedings',
    eyebrow: 'Family law and child custody',
    title: 'Toxicology expert witness for family proceedings',
    intro:
      'In care and private law proceedings, drug and alcohol test results can carry real weight in decisions about children. Dr Breidi provides independent reports that explain what hair, nail, blood and urine results can show, what they cannot, and how confident the court can be in them.',
    audience: ['Local authority legal teams', 'Solicitors for parents', 'Children’s guardians and their solicitors', 'Single joint expert instructions'],
    sections: [
      {
        title: 'What testing can show',
        paragraphs: [
          'Different samples answer different questions. Choosing the right test, and reading it correctly, matters as much as the result itself.',
        ],
        points: [
          'Hair can give a picture of drug or alcohol use over months. Segmental analysis can give an approximate timeline.',
          'Nails can reflect use over a longer period, with less precise timing.',
          'Blood markers such as PEth reflect alcohol use over roughly the previous few weeks.',
          'Urine and oral fluid reflect recent use, over hours to days.',
        ],
      },
      {
        title: 'The questions that often matter',
        paragraphs: [
          'Most disputes are not about whether a laboratory found something, but about what the finding means. A careful report addresses each of these openly.',
        ],
        points: [
          'Does the result show use, or could it reflect external contamination?',
          'Could hair dye, bleaching or other treatment have lowered the results?',
          'Which cut-offs were applied, and are low-level results reliable?',
          'Are the results consistent with the account of abstinence or reduced use?',
          'Do the alcohol markers in hair and blood point the same way?',
        ],
      },
      {
        title: 'Experience in the Family Court',
        paragraphs: [
          'Dr Breidi has given evidence in the Family Court on hair strand testing, including in Re H (Hair Strand Testing) [2017] EWFC 64, a reported judgment on the interpretation of hair test results. His published research includes work on hair digestion methods, false positive screening results and drug testing in nails.',
        ],
      },
    ],
    help: [
      'Interpretation of hair, nail, blood, urine and oral fluid results',
      'Review of a report by another expert or testing laboratory',
      'Advice on which test to order and over what period',
      'Answers to written questions and attendance at hearings',
    ],
    faqs: [
      {
        q: 'Can a hair test show when drugs were used?',
        a: 'Only approximately. Head hair grows on average about one centimetre a month, so analysing the hair in sections can give a rough timeline. Growth rates vary between people and hair does not all grow at once, so timing conclusions always carry some uncertainty.',
      },
      {
        q: 'Can hair testing tell drug use apart from exposure?',
        a: 'Often, but not always. Laboratories wash samples and look for substances the body produces when it breaks a drug down, such as benzoylecgonine and hydroxycocaine for cocaine. The pattern and level of these results, read with the rest of the evidence, help an expert assess whether use or contamination is more likely.',
      },
      {
        q: 'Does hair dye or bleach affect the results?',
        a: 'Yes. Cosmetic treatments such as bleaching and dyeing can reduce drug and alcohol marker concentrations in hair. A report should record any treatment and explain how it may affect the interpretation.',
      },
      {
        q: 'Can you review a hair test report produced by someone else?',
        a: 'Yes. A review looks at the sample, the chain of custody, the methods and cut-offs used, and whether the conclusions are supported by the data.',
      },
    ],
  },
  {
    slug: 'drink-and-drug-driving',
    icon: 'car',
    label: 'Drink and drug driving',
    seoTitle: 'Drink and Drug Driving Toxicology Expert Witness',
    seoDescription:
      'Toxicology expert reports in drink and drug driving cases: back calculation, post-driving drinking, specified drug limits, prescribed medicines and impairment.',
    serviceType: 'Toxicology expert witness for drink and drug driving cases',
    eyebrow: 'Drink and drug driving',
    title: 'Toxicology expert witness for drink and drug driving',
    intro:
      'Driving cases often turn on a single number and the time it was taken. Dr Breidi provides independent reports on breath, blood and urine results, the science behind the legal limits, and what a result can say about the time of driving.',
    audience: ['Criminal defence and prosecution solicitors', 'Barristers', 'Road traffic specialists'],
    sections: [
      {
        title: 'How the law uses toxicology',
        paragraphs: [
          'In England and Wales, there are three main routes. Driving with alcohol above the prescribed limit is an offence under section 5 of the Road Traffic Act 1988. Section 5A sets blood limits for a list of specified drugs, with low limits for illegal drugs and higher limits for certain medicines. Section 4 covers driving while unfit through drink or drugs, which needs evidence of impairment.',
          'The prescribed alcohol limits in England and Wales are 35 micrograms per 100 millilitres of breath, 80 milligrams per 100 millilitres of blood and 107 milligrams per 100 millilitres of urine. Scotland has lower limits.',
        ],
      },
      {
        title: 'Common scientific issues',
        paragraphs: ['A toxicology report can help the court with questions such as these.'],
        points: [
          'Back calculation: estimating the alcohol level at the time of driving from a later sample.',
          'Drinking after driving: whether the claimed drinks are consistent with the result.',
          'Prescribed medicines: whether a result is consistent with taking medicine as directed.',
          'Sample collection, storage and analysis, including measurement uncertainty.',
          'Whether a drug result says anything about impairment at the time.',
        ],
      },
    ],
    help: [
      'Back calculation and post-driving drinking calculations',
      'Interpretation of blood results for specified drugs',
      'Review of laboratory results and procedures',
      'Reports on impairment, and oral evidence',
    ],
    faqs: [
      {
        q: 'What is back calculation?',
        a: 'A scientific estimate of a person’s alcohol level at an earlier time, usually the time of driving, from a sample taken later. It relies on assumptions about how quickly alcohol is absorbed and eliminated, so the result is normally given as a range, and the assumptions should be stated.',
      },
      {
        q: 'Can drinking after driving explain a high reading?',
        a: 'It can, and in England and Wales the law allows a driver to argue that drinks taken after driving took them over the limit. The court usually needs expert evidence showing whether the claimed drinks are consistent with the measured result.',
      },
      {
        q: 'What if the driver takes prescribed medicine?',
        a: 'For specified medicines such as some benzodiazepines and opioids, the law provides a medical defence where the drug was prescribed or supplied for medical purposes and taken in line with the advice given. An expert can comment on whether the result is consistent with that use. The defence does not apply if the driver was impaired.',
      },
      {
        q: 'Does a positive drug result prove impairment?',
        a: 'No. For the specified drugs offence, the question is whether the concentration was over the limit. For the impairment offence, the prosecution must show that driving ability was impaired, and a drug result alone does not prove that.',
      },
    ],
  },
  {
    slug: 'criminal-toxicology',
    icon: 'gavel',
    label: 'Criminal forensic toxicology',
    seoTitle: 'Criminal Forensic Toxicology Expert Witness UK',
    seoDescription:
      'Independent forensic toxicology reports for criminal proceedings: intoxication, drug-facilitated offences, new psychoactive substances and review of laboratory evidence.',
    serviceType: 'Forensic toxicology expert witness for criminal proceedings',
    eyebrow: 'Criminal forensic toxicology',
    title: 'Forensic toxicology expert witness for criminal cases',
    intro:
      'In criminal proceedings, toxicology can bear on intoxication, memory, behaviour and the reliability of an account. Dr Breidi provides independent reports that set out what the results show, how they were produced and the limits of what can be concluded.',
    audience: ['Defence solicitors', 'Barristers', 'Prosecuting authorities'],
    sections: [
      {
        title: 'Where toxicology evidence arises',
        paragraphs: ['Typical questions in criminal cases include:'],
        points: [
          'The likely level of intoxication at the time of an incident.',
          'Whether a substance could explain a person’s behaviour or memory loss.',
          'Possible drug-facilitated offences, where timing of samples is critical.',
          'New psychoactive substances that routine tests may not detect.',
          'Whether laboratory results were produced and reported correctly.',
        ],
      },
      {
        title: 'Reading results with care',
        paragraphs: [
          'A drug concentration rarely answers a criminal question on its own. Tolerance, timing, other substances and the limits of published data all affect what a result can support. A good report states those limits plainly, so the court can give the evidence the right weight.',
          'An expert’s duty is to the court, whichever party gives the instruction. Reports comply with Part 19 of the Criminal Procedure Rules.',
        ],
      },
    ],
    help: [
      'Interpretation of blood, urine, hair and oral fluid results',
      'Opinion on intoxication and the likely effects of drugs and alcohol',
      'Review of prosecution or defence toxicology evidence',
      'Oral evidence, in person or by video link',
    ],
    faqs: [
      {
        q: 'Can toxicology show how intoxicated someone was?',
        a: 'It can help, but rarely gives a precise answer. A concentration can be compared with published data on effects, but tolerance, timing and other substances all matter. An expert can usually say whether a result is consistent with an account rather than prove a particular level of impairment.',
      },
      {
        q: 'How soon should samples be taken in a suspected drug-facilitated offence?',
        a: 'As soon as possible. Many relevant drugs leave blood and urine within hours to a few days. Where samples were not taken in time, hair testing some weeks later can sometimes show exposure, although it cannot pinpoint a single day.',
      },
      {
        q: 'Can routine tests miss newer drugs?',
        a: 'Yes. New psychoactive substances such as nitazenes and other synthetic opioids may not be detected by routine screening. Targeted analysis by mass spectrometry is usually needed, and the method must actually include the substance.',
      },
    ],
  },
  {
    slug: 'post-mortem-toxicology',
    icon: 'microscope',
    label: 'Post-mortem toxicology',
    seoTitle: 'Post-Mortem Toxicology Expert Witness UK',
    seoDescription:
      'Independent interpretation of post-mortem toxicology for inquests and civil and criminal cases: drug concentrations, redistribution, tolerance and cause of death.',
    serviceType: 'Post-mortem toxicology expert witness',
    eyebrow: 'Post-mortem toxicology',
    title: 'Post-mortem toxicology and cause of death',
    intro:
      'After a death, toxicology results are often central to understanding what happened, and they are among the hardest results to interpret. Dr Breidi provides independent reports explaining what post-mortem findings can and cannot show about the role of drugs or alcohol.',
    audience: ['Solicitors representing families at inquests', 'Solicitors in civil and criminal cases', 'Barristers'],
    sections: [
      {
        title: 'Why post-mortem results are complex',
        paragraphs: ['Concentrations measured after death can differ from those during life. Interpretation needs to consider:'],
        points: [
          'Post-mortem redistribution, where drugs move between tissues and blood after death.',
          'The sampling site, with peripheral blood usually preferred to blood from near the heart.',
          'Tolerance in regular users, which means the same level can affect people very differently.',
          'Combinations of drugs and alcohol, which can be dangerous at individually modest levels.',
          'Decomposition and storage, which can change results.',
        ],
      },
      {
        title: 'The role of the toxicologist',
        paragraphs: [
          'The cause of death is decided by the pathologist and the coroner or court, taking all the evidence into account. A toxicologist’s role is to explain what the results mean, how reliable they are, and whether they are consistent with the circumstances described.',
        ],
      },
    ],
    help: [
      'Interpretation of post-mortem toxicology reports',
      'Opinion on the possible contribution of drugs or alcohol to a death',
      'Review of sampling, analysis and reporting',
      'Reports for inquests, civil claims and criminal proceedings',
    ],
    faqs: [
      {
        q: 'Can a toxicologist say what caused a death?',
        a: 'Not alone. The cause of death is determined by the pathologist and the coroner or court, considering all the evidence. A toxicologist explains what the drug and alcohol findings mean and whether they could have caused or contributed to the death.',
      },
      {
        q: 'Why can post-mortem drug levels be misleading?',
        a: 'After death, drugs can move from organs and tissues into the blood, so concentrations can rise, particularly in blood taken near the heart. This is called post-mortem redistribution, and it is one reason the sampling site matters.',
      },
      {
        q: 'Can tolerance explain a high drug level?',
        a: 'It can. People who use a drug regularly may survive concentrations that would be dangerous to others, so there is often an overlap between levels seen in living users and in deaths. This is why results must be read with the person’s history.',
      },
    ],
  },
];

/* ---------------------------------------------------------------------------
 * 8. LABORATORY CONSULTANCY PAGE
 * ------------------------------------------------------------------------- */

export const consultancy = {
  hero: {
    eyebrow: 'Laboratory consultancy',
    title: 'Quality and accreditation support for laboratories',
    text: 'Dr Breidi helps testing laboratories prepare for ISO 15189 assessment, review point-of-care testing and plan new services. He has worked as a Laboratory Director and Head of Toxicology.',
    cta: { label: 'Discuss a project', href: '/contact/?service=consultancy' },
    photo: 'consultancy' as const,
  },
  audience: {
    title: 'Who it is for',
    items: [
      { title: 'Toxicology and testing laboratories', text: 'Clinical, forensic and workplace laboratories improving quality or preparing for assessment.' },
      { title: 'Clinics', text: 'Clinics introducing point-of-care testing under ISO 15189:2022.' },
      { title: 'New providers', text: 'Organisations entering the drug, alcohol or DNA testing market.' },
      { title: 'Growing laboratories', text: 'Laboratories adding capacity, new sites or new methods.' },
    ],
  },
  services: {
    title: 'What is provided',
    intro: 'Support is shaped around your laboratory, your risks and your timeline.',
    items: [
      {
        icon: 'shield-check',
        title: 'ISO 15189 readiness and point-of-care testing',
        text: 'Gap analysis, document review and practical preparation for accreditation assessment.',
      },
      {
        icon: 'clipboard-check',
        title: 'Quality management systems',
        text: 'Quality systems, competency frameworks and KPIs that staff actually use and assessors can follow.',
      },
      {
        icon: 'atom',
        title: 'Method development and validation',
        text: 'Developing and validating methods using LC-MS/MS, GC-MS, ICP, AAS, UV and FT-IR.',
      },
      {
        icon: 'route',
        title: 'Sample collection and chain of custody',
        text: 'Collection quality, sample preparation and chain of custody processes that stand up to scrutiny.',
      },
      {
        icon: 'workflow',
        title: 'Setup, growth and strategy',
        text: 'Process design, screening and confirmation workflows, results reporting and plans for growth.',
      },
      {
        icon: 'users',
        title: 'Interim leadership',
        text: 'Interim Laboratory Director or Head of Toxicology support during a transition or recruitment.',
        demo: true, // DEMO – CONFIRM WITH CLIENT
      },
    ],
  },
  expertise: {
    title: 'Technical expertise',
    groups: [
      { label: 'Analytical techniques', items: ['LC-MS/MS', 'GC-MS', 'AAS', 'ICP', 'UV', 'FT-IR'] },
      { label: 'Standards', items: ['ISO 15189:2022, including point-of-care testing'] },
      {
        label: 'Laboratory leadership',
        items: [
          'Strategy',
          'Process design',
          'Quality assurance',
          'Competency',
          'KPIs',
          'Sample collection quality',
          'Sample preparation',
          'Screening and confirmation',
          'Results and interpretation',
        ],
      },
    ],
  },
  engagement: {
    title: 'How it works',
    intro: 'Four clear stages, so you always know what comes next.',
    steps: [
      { title: 'Discovery call', text: 'A short call, with no obligation, to understand your laboratory, goals and deadlines.' },
      { title: 'Assessment', text: 'A review of processes, documents, data and people against the relevant standard.' },
      { title: 'Roadmap', text: 'A prioritised, costed plan with clear owners, milestones and quick wins.' },
      { title: 'Implementation', text: 'Practical help to deliver the plan, train staff and prepare for assessment.' },
    ],
  },
  cta: {
    title: 'Planning an assessment or a new service?',
    text: 'Book a discovery call to talk through where your laboratory is now and where it needs to be.',
    primary: { label: 'Book a discovery call', href: '/contact/?service=consultancy' },
    secondary: { label: 'About Dr Breidi', href: '/about/' },
  },
};

/* ---------------------------------------------------------------------------
 * 9. TRAINING & CPD PAGE
 * ------------------------------------------------------------------------- */

export const training = {
  hero: {
    eyebrow: 'Training and CPD',
    title: 'Toxicology training for legal professionals',
    text: 'Learn how to read an expert report, question test results and assess the limits of the evidence. Training is available for solicitors, barristers and local authority teams.',
    cta: { label: 'Ask about training', href: '/contact/?service=training' },
    photo: 'training' as const,
  },
  webinar: {
    label: 'CPD accredited webinar',
    title: 'How To Read An Expert Witness Report',
    audience: 'For family law solicitors, barristers and local authority teams.',
    text: 'Toxicology reports can be long and technical. This session gives legal teams a simple way to find what matters, test the reasoning and make better use of expert evidence.',
    outcomesTitle: 'You will learn to',
    outcomes: [
      'Find the key findings and warning signs in an expert report',
      'Work through complex scientific data with confidence',
      'Ask the right questions of the expert and the laboratory',
      'Make effective use of expert evidence in your case',
    ],
  },
  inHouse: {
    title: 'In-house training',
    text: 'Sessions for law firms, chambers and local authorities, built around the cases your team handles. Online or in person.',
    demo: true, // DEMO – CONFIRM WITH CLIENT (topics)
    topics: [
      'Hair drug and alcohol testing: what results mean',
      'Alcohol markers, including EtG, FAEE and PEth',
      'Blood and urine testing in criminal and driving cases',
      'DNA and relationship testing in family proceedings',
      'New psychoactive substances and emerging drugs',
      'Chain of custody and sample integrity',
    ],
  },
  academic: {
    title: 'An experienced teacher',
    text: 'Dr Breidi lectured in analytical and physical chemistry at Kingston University for nine years and holds a teaching qualification in UK Higher Education. He explains complex science clearly, without jargon.',
    stats: [
      { value: '9 years', label: 'lecturing at Kingston University' },
      { value: '20+', label: 'training courses and webinars delivered' },
      { value: 'UK HE', label: 'teaching qualification' },
    ],
  },
  past: {
    title: 'Recent webinars',
    text: 'A selection of webinars Dr Breidi has presented for legal professionals.',
    items: [
      'Contamination of Forensic Toxicology Samples in Child Custody Cases',
      'Navigating the Limitations of Hair Testing for Drug and Alcohol Use in Child Law Proceedings',
      'Alcohol Testing for Family Law Proceedings: Know Your Tests',
      'Understanding Alcohol Testing in Care Proceedings: A Case Study',
      'Definitive Cocaine Consumption Marker: Hydroxycocaine',
      'SCRAM Continuous Alcohol Monitoring: How It Works',
      'DNA Testing for Immigration and Family Law Cases',
    ],
  },
  cta: {
    title: 'Train your team on toxicology evidence',
    text: 'Tell us about your team, the cases you handle and the format you prefer.',
    primary: { label: 'Ask about training', href: '/contact/?service=training' },
    secondary: { label: 'Read the insights', href: '/insights/' },
  },
};

/* ---------------------------------------------------------------------------
 * 10. ABOUT PAGE
 * ------------------------------------------------------------------------- */

export const about = {
  hero: {
    eyebrow: 'About',
    title: 'Dr Salah Breidi',
    text: 'Forensic toxicologist, expert witness and laboratory consultant based in Bath, Somerset.',
    navigation: 'Profile sections',
    qualifications: 'Qualifications',
    publications: 'Publications',
  },
  bioTitle: 'Professional background',
  bio: [
    'Dr Breidi has investigated and reported on thousands of toxicology cases. He gives expert evidence in the High Court, Magistrates’ Courts and Family Courts.',
    'His career covers every stage of a toxicology result. He has led laboratories as Laboratory Director, Toxicology Director and General Manager of forensic services, working to ISO 15189 and ISO 22870. He now leads AttoLife, which provides drug, alcohol and DNA testing for the legal sector, and reports as an expert with Experts Reports in Oxford.',
    'Alongside his forensic work, Dr Breidi spent nine years lecturing in analytical and physical chemistry at Kingston University, where he also completed his PhD in Toxicology.',
    'He is a Fellow of the Royal Society of Chemistry, a Fellow of the Institute of Biomedical Science, registered with the Health and Care Professions Council and a European Registered Toxicologist.',
  ],
  timelineTitle: 'Career',
  educationTitle: 'Education',
  credentialsTitle: 'Qualifications and memberships',
  international: {
    title: 'International work',
    text: 'In 2014 Dr Breidi was certified as a forensic scientist by Justice Rapid Response, together with the International Association of Forensic Sciences (IAFS). The certification supports the deployment of forensic experts to States, the United Nations and the International Criminal Court in the investigation of serious international crimes.',
  },
  cv: {
    title: 'Curriculum vitae',
    text: 'A full CV, including publications and case experience, is available to download.',
    label: 'Download CV (PDF)',
    preview: 'This sample PDF is a placeholder for Dr Breidi’s full CV.',
    previewLabel: 'Preview CV (PDF)',
  },
  cta: {
    title: 'Discuss a case or project',
    text: 'For expert witness instructions, laboratory consultancy or training, get in touch with a brief outline.',
    primary: { label: 'Get in touch', href: '/contact/' },
    secondary: { label: 'Expert witness services', href: '/expert-witness/' },
  },
};

/** Career history, newest first. */
export const career = [
  {
    role: 'Venture Lead and Director',
    org: 'AttoLife',
    period: '2024 to present',
    text: 'Drug, alcohol and DNA testing for the legal sector.',
  },
  {
    role: 'Forensic Toxicologist and Expert Witness',
    org: 'Experts Reports, Oxford',
    period: '2022 to present',
    text: 'Toxicology expert reports and evidence for the courts.',
  },
  {
    role: 'General Manager',
    org: 'Eurofins Forensic Services, London',
    period: '2023 to 2024',
    text: 'Leadership of forensic services operations.',
  },
  {
    role: 'Toxicology Director and Laboratory Director',
    org: 'Katalyst Laboratories',
    period: '2022 to 2023',
    text: 'Laboratory leadership under ISO 15189 and ISO 22870.',
  },
  {
    role: 'Head of Toxicology and Expert Witness',
    org: 'DNA Legal',
    period: '2017 to 2022',
    text: 'Led toxicology services and reported as an expert witness.',
  },
  {
    role: 'Laboratory Director',
    org: 'DNA Workplace, Somerset',
    period: '2020 to 2022',
    text: 'Directed laboratory operations for workplace testing.',
  },
  {
    role: 'Forensic Toxicologist',
    org: 'DNA Worldwide Group',
    period: '2016 to 2018',
    text: 'Forensic toxicology analysis and reporting.',
  },
  {
    role: 'Lecturer in Analytical and Physical Chemistry',
    org: 'Kingston University',
    period: '2013 to 2022',
    text: 'Teaching analytical and physical chemistry.',
  },
  {
    role: 'Scientific Researcher',
    org: 'Kingston University',
    period: '2010 to 2016',
    text: 'Toxicology research.',
  },
  {
    role: 'Lab Supervisor and Lab Demonstrator',
    org: 'Kingston University',
    period: '2010 to 2015',
    text: 'Supervision of laboratory teaching.',
  },
];

export const education = [
  { award: 'PhD in Toxicology', institution: 'Kingston University London', demo: false },
  { award: 'MSc in Forensic and Chemical Analysis', institution: '', demo: true }, // DEMO – CONFIRM WITH CLIENT (institution)
  { award: 'BSc in Medical Laboratory Sciences', institution: 'University of Balamand', demo: false },
  { award: 'Teaching qualification in UK Higher Education', institution: '', demo: false },
];

/**
 * Credentials, shown as badges (home page row and About page grid).
 * `short` is the badge text; `name` and `text` explain the letters.
 */
export const credentials = [
  {
    short: 'FRSC',
    name: 'Fellow of the Royal Society of Chemistry',
    year: '2025',
    text: 'Fellowship of the UK professional body for the chemical sciences.',
  },
  {
    short: 'FIBMS',
    name: 'Fellow of the Institute of Biomedical Science',
    year: '2021',
    text: 'Fellowship of the professional body for biomedical scientists in the UK.',
  },
  {
    short: 'HCPC',
    name: 'Health and Care Professions Council',
    year: '2021',
    text: 'Registered with the UK regulator of health and care professions.',
  },
  {
    short: 'ERT',
    name: 'European Registered Toxicologist (EUROTOX)',
    year: '',
    text: 'Registered through EUROTOX, the federation of European toxicology societies.',
  },
  {
    short: 'MIACFT',
    name: 'International Alliance of Clinical and Forensic Toxicologists',
    year: '2021',
    text: 'Member of an international alliance of clinical and forensic toxicologists.',
  },
  {
    short: 'JRR / IAFS',
    name: 'Justice Rapid Response and International Association of Forensic Sciences',
    year: '2014',
    text: 'Certified forensic scientist supporting States, the UN and the International Criminal Court.',
  },
];

/** Further professional memberships (About page). */
export const memberships = [
  { short: 'TIAFT', name: 'The International Association of Forensic Toxicologists' },
  { short: 'BTS', name: 'British Toxicology Society' },
  { short: 'EWDTS', name: 'European Workplace Drug Testing Society' },
  { short: 'SoHT', name: 'Society of Hair Testing' },
  { short: 'MCSFS', name: 'Member of the Chartered Society of Forensic Sciences' },
  { short: 'EUROTOX', name: 'Federation of European Toxicologists and European Societies of Toxicology' },
];

/* ---------------------------------------------------------------------------
 * 10b. RESEARCH, PUBLICATIONS & ONLINE PROFILES
 *
 *  Waiting for details from Dr Breidi. While a list is empty its section is
 *  hidden, so nothing is shown until real details are added.
 *  Never add a publication that has not been confirmed.
 * ------------------------------------------------------------------------- */

export interface Publication {
  /** Exact title of the paper, thesis or talk. */
  title: string;
  /** e.g. 'Breidi S, Smith J, Jones A' (optional) */
  authors?: string;
  /** Journal, university or conference name. */
  venue: string;
  year: string;
  /** 'Journal article', 'PhD thesis', 'Conference', 'Book chapter' or 'Article' */
  type: string;
  /** Link to the paper. A DOI link (https://doi.org/...) is best. */
  url?: string;
  doi?: string;
}

export const research = {
  title: 'Research and publications',
  /** A short summary of research interests (leave '' to hide). */
  summary:
    'Peer reviewed research on hair and nail testing for drugs and alcohol, alcohol biomarkers and analytical methods such as GC-MS and LC-MS/MS. Dr Breidi has also written more than 30 articles for legal professionals.',
};

/** Newest first. Example entry (copy, then fill in):
 *  { title: '...', authors: '...', venue: 'Journal name', year: '2019', type: 'Journal article', url: 'https://doi.org/...' },
 */
export const publications: Publication[] = [
  {
    title: 'Expert Advice: 101 Questions Answered about Separating with Children (2nd edition), contributing expert',
    venue: 'Bath Publishing',
    year: '2020',
    type: 'Book chapter',
  },
  {
    title: 'Phosphatidylethanol (PEth): the superior direct alcohol biomarker against MCV, AST, ALT, GGT and CDT',
    authors: 'Breidi SE',
    venue: 'American Journal of Biomedical Science & Research',
    doi: '10.34297/AJBSR.2019.03.000623',
    url: 'https://doi.org/10.34297/AJBSR.2019.03.000623',
    year: '2019',
    type: 'Journal article',
  },
  {
    title: 'Microdosing: the impact of quantifying LSD tabs after being seized at a UK festival',
    authors: 'Breidi SE, Meacham C, Nicholson D, Morden H, Danks M',
    venue: 'EC Pharmacology and Toxicology 7.5',
    year: '2019',
    type: 'Journal article',
  },
  {
    title: 'Expert Advice: 101 Questions Answered about Separating with Children (1st edition), contributing expert',
    venue: 'Bath Publishing',
    year: '2019',
    type: 'Book chapter',
  },
  {
    title:
      'The quantitation of cocaine, benzoylecgonine, norcocaine and anhydroecgonine methyl ester in human finger and toenail samples by LC-MS/MS',
    authors: 'Breidi SE, Meacham C, Cirimele V, Nicholson D',
    venue: 'Society of Hair Testing',
    year: '2018',
    type: 'Conference',
  },
  {
    title: 'False positive drug results by ELISA associated with enzymatic hair digestion',
    authors: 'Barker J, Petróczi A, Naughton DP, Breidi SE',
    venue: 'Open Access Journal of Toxicology',
    doi: '10.19080/OAJT.2017.01.555560',
    url: 'https://doi.org/10.19080/OAJT.2017.01.555560',
    year: '2017',
    type: 'Journal article',
  },
  {
    title:
      'Discrimination of car tyre rubber samples using ICP-MS, ATR-IR and pyrolysis GC-MS and the subsequent matching to skid marks',
    authors: 'Breidi SE, Barker J, Barton S, Ghatora B',
    venue: 'World Forensic Festival, Seoul',
    year: '2014',
    type: 'Conference',
  },
  {
    title: 'Chemical tyre rubber analysis with analytical techniques for the discrimination of car tyre samples',
    authors: 'Breidi SE, Barker J, Barton S, Ghatora B',
    venue: 'World Forensic Festival, Seoul',
    year: '2014',
    type: 'Conference',
  },
  {
    title: 'Development and application of hyphenated mass spectrometry techniques for drug analysis in human hair',
    authors: 'Barker J, Deshmukh NIK, Shah SAB, Archer R, Breidi SE, Petróczi A, Cross P, Naughton D',
    venue: 'BIT 2013',
    year: '2013',
    type: 'Conference',
  },
  {
    title: 'Tyre rubber analysis from car skid marks using multiple analytical techniques',
    authors: 'Breidi SE, Barker J, Barton S, Ghatora B',
    venue: 'FORREST 2013, Cambridge',
    year: '2013',
    type: 'Conference',
  },
  {
    title:
      'Enzymatic digestion and selective quantification of underivatised delta-9-tetrahydrocannabinol and cocaine in human hair using gas chromatography-mass spectrometry',
    authors: 'Breidi SE, Barker J, Petróczi A, Naughton DP',
    venue: 'Journal of Analytical Methods in Chemistry, vol. 2012, Article ID 907893',
    year: '2012',
    type: 'Journal article',
    doi: '10.1155/2012/907893',
    url: 'https://pubmed.ncbi.nlm.nih.gov/22567573/',
  },
];

/**
 * Articles written for other websites (About page). Newest first.
 * Leave url '' when there is no direct link to the article.
 */
export const writing = {
  title: 'Articles for legal professionals',
  text: 'Dr Breidi has written or contributed to more than 30 articles on testing and evidence. Here is a selection of his contributions.',
  items: [
    { title: 'Reflections from the Jersey International Child Law Conference 2025', publisher: 'AttoLife', date: '2025-04-03', url: 'https://www.attolife.co.uk/blog/2025/4/reflections-from-the-jersey-international-childlaw-conference-2025/' },
    { title: 'Cocaine: external contamination, inconclusive results and legal implications', publisher: 'AttoLife', date: '2025-02-27', url: 'https://www.attolife.co.uk/blog/2025/2/cocaine-external-contamination-inconclusive-results-and-legal-implications/' },
    { title: 'The role of alcohol biomarkers', publisher: 'AttoLife', date: '2025-02-05', url: 'https://www.attolife.co.uk/blog/2025/2/the-role-of-alcohol-biomarkers-in-family-law/' },
    { title: 'What is a toxicology report and what it shows', publisher: 'AttoLife', date: '2025-01-24', url: 'https://www.attolife.co.uk/blog/2025/1/what-is-toxicology-report/' },
    { title: 'No excuses: why hydroxycocaine rules out passive cocaine exposure', publisher: 'AttoLife', date: '2025-01-07', url: 'https://www.attolife.co.uk/blog/2025/1/why-hydroxycocaine-rules-out-passive-cocaine-exposure/' },
    { title: 'What is the CDT blood test?', publisher: 'AttoLife', date: '2024-12-20', url: 'https://www.attolife.co.uk/blog/2024/12/what-is-the-cdt-blood-test-for-alcohol/' },
    { title: 'Understanding cut-off levels in hair drug testing', publisher: 'AttoLife', date: '2024-12-19', url: 'https://www.attolife.co.uk/blog/2024/12/understanding-cut-off-levels-in-hair-drug-testing/' },
    { title: 'Understanding the detection window for hair strand testing', publisher: 'AttoLife', date: '2024-10-23', url: 'https://www.attolife.co.uk/blog/2024/10/understanding-the-detection-window-for-hair-strand-testing/' },
    { title: 'How reliable are EtG and EtPa as markers of alcohol in legal cases?', publisher: 'AttoLife', date: '2024-09-27', url: 'https://www.attolife.co.uk/blog/2024/9/how-reliable-are-etg-and-etpa-as-markers-of-alcohol-in-legal-cases/' },
    { title: 'Comparing drug testing methods: blood, nail and hair', publisher: 'AttoLife', date: '2024-06-07', url: 'https://www.attolife.co.uk/blog/2024/6/comparing-drug-testing-methods-blood-nail-and-hair/' },
    { title: 'What is an expert witness report and how to get one', publisher: 'DNA Legal', date: '2021-02-04', url: 'https://www.dnalegal.com/blog/expert-witness-reports' },
    { title: 'How does cosmetic treatment impact hair alcohol and drugs tests', publisher: 'DNA Legal', date: '2021-01-08', url: 'https://www.dnalegal.com/blog/how-does-cosmetic-treatment-impact-hair-alcohol-and-drugs-tests' },
    { title: 'CBD and drug testing: your questions answered', publisher: 'DNA Legal', date: '2020-08-18', url: 'https://www.dnalegal.com/blog/cbd-drug-testing' },
    {
      title: 'What does a non-negative drug result mean?',
      publisher: 'DNA Legal',
      date: '2020-01-15',
      url: 'https://www.dnalegal.com/blog/what-does-non-negative-drug-result-mean',
    },
    {
      title: 'SoHT alcohol consensus: the use of alcohol markers in hair',
      publisher: 'DNA Legal',
      date: '2019-08-08',
      url: 'https://www.dnalegal.com/blog/soht-alcohol-consensus-use-alcohol-markers-hair',
    },
  ],
};

/**
 * Online profiles. Filled-in links appear on the About page and are added to
 * the site's structured data, so Google and AI search connect them to him.
 */
export const profiles: { label: string; url: string }[] = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/salah-eddine-breidi-expert-frsc-fibms-hcpc/' },
  { label: 'ORCID', url: '' }, // DEMO – CONFIRM WITH CLIENT
  { label: 'Google Scholar', url: '' }, // DEMO – CONFIRM WITH CLIENT
  { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/Salah-Breidi-2' },
  { label: 'Experts Reports profile', url: '' }, // DEMO – CONFIRM WITH CLIENT
  { label: 'AttoLife', url: '' }, // DEMO – CONFIRM WITH CLIENT
  { label: 'Google Business Profile', url: '' }, // DEMO – CONFIRM WITH CLIENT
];

/* ---------------------------------------------------------------------------
 * 11. TESTIMONIALS. DEMO – CONFIRM WITH CLIENT
 *     Replace with real, approved quotes. Never use names without consent.
 * ------------------------------------------------------------------------- */

export const testimonials: { quote: string; role: string; source?: { label: string; url: string }; demo?: boolean }[] = [
  {
    quote:
      'I have just seen Dr Breidi give evidence. In my opinion he was excellent, very understandable and clearly knowledgeable.',
    role: 'Barrister',
  },
  {
    // Remark about the three testing experts in the case, quoted in full so it is not taken out of context.
    // DEMO – CHECK the exact wording against paragraph 53 of the judgment, then remove demo: true.
    quote: 'Ms John, Mr Poulton and Dr Breidi have enormous experience of giving opinions on hair strand tests.',
    role: 'Mr Justice Peter Jackson, Re H (Hair Strand Testing) [2017] EWFC 64',
    source: { label: 'Read the judgment', url: 'https://caselaw.nationalarchives.gov.uk/ewfc/2017/64' },
    demo: true,
  },
];

/* ---------------------------------------------------------------------------
 * 12. CONTACT PAGE
 * ------------------------------------------------------------------------- */

export const contactPage = {
  hero: {
    title: 'Contact Dr Breidi',
    text: 'Briefly describe the help you need and any deadlines. Please leave out confidential case details.',
    photo: 'bath' as const,
  },
  breadcrumb: 'Contact',
  panelTitle: 'What to include',
  panelNote: 'Please wait until you have agreed how to transfer any confidential case papers before sending them.',
  linkedIn: 'LinkedIn profile',
  newTab: 'Opens in a new tab',
  form: {
    title: 'Enquiry form',
    required: 'Required fields are marked with an asterisk',
    name: 'Name',
    nameError: 'Please enter your name.',
    email: 'Email',
    emailError: 'Please enter a valid email address.',
    more: 'Add an organisation or phone number (optional)',
    organisation: 'Organisation',
    phone: 'Phone',
    deadline: 'Deadline or hearing date',
    deadlineHint: 'For example, 14 March',
    service: 'Service needed',
    select: 'Select a service',
    serviceError: 'Please choose a service.',
    message: 'Message',
    messageError: 'Please enter at least 10 characters.',
    messageHint: 'Give a brief outline of your enquiry and any deadlines.',
    serviceOptions: [
      { value: 'expert-witness', label: 'Expert witness', icon: 'scale', hint: 'Include the type of proceedings, questions for the expert and any hearing dates.' },
      { value: 'consultancy', label: 'Laboratory consultancy', icon: 'microscope', hint: 'Describe the laboratory, the support you need and any deadlines.' },
      { value: 'training', label: 'Training', icon: 'graduation', hint: 'Outline the topic, audience, preferred format and possible dates.' },
      { value: 'other', label: 'Other' },
    ],
    honeypot: 'Leave this field empty',
    confidentialityLabel: 'I will not include confidential case details in this form.',
    confidentialityError: 'Please confirm before sending.',
    consentLabel: 'I agree to my details being used to reply to this enquiry, as set out in the',
    consentError: 'Please agree to the privacy policy.',
    policy: 'privacy policy',
    submitLabel: 'Send enquiry',
    sending: 'Sending…',
    errorTitle: 'Message not sent',
    successTitle: 'Thank you. Your enquiry has been sent.',
    successText: 'Dr Breidi will reply as soon as possible, usually the same working day.',
    errorText: 'Please try again or email Dr Breidi directly at',
    demoNotice: 'This demo form cannot send messages. Please use the email address or phone number above for enquiries.',
    demoSubmitLabel: 'Check form',
    demoText: 'Form checked. No message was sent.',
  },
};

/* ---------------------------------------------------------------------------
 * 13. PRIVACY POLICY. DEMO – CONFIRM WITH CLIENT
 *     Have this reviewed before launch. Update `updated` when you change it.
 * ------------------------------------------------------------------------- */

export const privacy = {
  updated: '15 November 2026',
  demo: true, // DEMO – CONFIRM WITH CLIENT (controller details and wording)
  intro:
    'This policy explains how personal data sent through this website is collected and used, in line with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.',
  sections: [
    {
      title: 'Who is responsible for your data',
      body: [
        'The data controller is Dr Salah Breidi, Bath, England. You can contact the controller using the details at the end of this policy.',
      ],
    },
    {
      title: 'What data is collected',
      body: [
        'When you use the contact form, we collect your name, organisation, email address, telephone number (optional), the service you are interested in, any deadline or hearing date you give, and your message.',
        'Please do not include confidential case details or sensitive information, such as health information, in the form.',
        'This website does not use advertising or tracking cookies. If privacy friendly analytics are turned on, they collect anonymous, combined usage data without cookies and without identifying you.',
      ],
    },
    {
      title: 'Why it is collected and the lawful basis',
      body: [
        'Your data is used only to reply to your enquiry, carry out conflict checks and, if you choose to go ahead, to take steps towards an engagement.',
        'The lawful basis is legitimate interests in responding to professional enquiries and, where relevant, taking steps at your request before entering into a contract.',
      ],
    },
    {
      title: 'Who your data is shared with',
      body: [
        'This website is hosted by Cloudflare. When you send the contact form, Cloudflare checks the submission for spam using its Turnstile service, and the message is delivered by email using Resend, an email delivery service. The form content is not stored on the website. These providers may process data outside the UK, subject to appropriate safeguards.',
        'Your data is not sold or used for marketing, and is not shared with anyone else unless the law requires it.',
      ],
    },
    {
      title: 'How long it is kept',
      body: [
        'Enquiries that do not lead to an instruction are deleted within 12 months. Where an instruction follows, records are kept for as long as needed for professional, legal and regulatory purposes.',
      ],
    },
    {
      title: 'Your rights',
      body: [
        'You have the right to access, correct or erase your personal data, to restrict or object to its use, and to data portability. To use any of these rights, please get in touch using the details below.',
        'You also have the right to complain to the Information Commissioner’s Office (ICO) at ico.org.uk. We would appreciate the chance to deal with your concerns first.',
      ],
    },
  ],
  contactTitle: 'Contact',
};

/* ---------------------------------------------------------------------------
 * 14. INSIGHTS, FOOTER & MISC
 * ------------------------------------------------------------------------- */

export const insightsPage = {
  hero: {
    eyebrow: 'Insights',
    title: 'Toxicology insights for legal professionals',
    text: 'Short, carefully sourced commentary on emerging drugs, testing and how scientific evidence is presented in court.',
  },
  disclaimer:
    'Insights are general commentary for professional readers. They are not legal or medical advice and should not be relied on for any individual case.',
  postCta: {
    title: 'Have a case involving these issues?',
    text: 'Get in touch with a brief outline to discuss whether an expert report would help.',
    primary: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
    secondary: { label: 'More insights', href: '/insights/' },
  },
};

/* ---------------------------------------------------------------------------
 * GLOSSARY (/glossary/)
 * Plain English definitions of terms found in toxicology reports. Each term
 * gets its own anchor (/glossary/#etg) and DefinedTerm structured data, so
 * Google and AI tools can quote a single definition. `aliases` are the exact
 * spellings looked for in articles, to link each article to the terms it uses.
 * General science and procedure only: no claims about any case or laboratory.
 * ------------------------------------------------------------------------- */

export const glossaryPage = {
  hero: {
    eyebrow: 'Glossary',
    title: 'Forensic toxicology terms, explained',
    text: 'Short, plain English definitions of the terms that appear in toxicology reports and laboratory documents, written for legal professionals.',
  },
  disclaimer:
    'Definitions are general guidance for professional readers. Practice, guidelines and the law change over time, so check current sources for any individual case.',
  cta: {
    title: 'Need more than a definition?',
    text: 'If a term in a report raises questions about your case, send a brief outline and your deadlines.',
    primary: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
    secondary: { label: 'Read the insights', href: '/insights/' },
  },
};

export interface GlossaryTerm {
  /** Anchor on the glossary page, e.g. 'etg' → /glossary/#etg */
  id: string;
  term: string;
  /** Full name when the term is an abbreviation, or the abbreviation when the term is spelled out. */
  expansion?: string;
  definition: string;
  /** Exact spellings looked for in articles (case sensitive). */
  aliases: string[];
  /** Optional link to a page or article that covers the topic in more depth. */
  related?: { label: string; href: string };
}

export const glossary: GlossaryTerm[] = [
  {
    id: 'cdt',
    term: 'CDT',
    expansion: 'Carbohydrate-deficient transferrin',
    definition:
      'A blood marker that rises with sustained heavy drinking over roughly the previous two weeks. It is an indirect marker, so it is usually interpreted alongside direct alcohol markers such as PEth.',
    aliases: ['CDT'],
  },
  {
    id: 'chain-of-custody',
    term: 'Chain of custody',
    definition:
      'The documented record of who collected a sample, when and how it was identified, sealed, stored, transported and handled, up to analysis. Gaps or errors in the record can affect the weight a court gives to a result.',
    aliases: ['chain of custody'],
    related: { label: 'How to read a toxicology expert report', href: '/insights/how-to-read-a-toxicology-expert-report/' },
  },
  {
    id: 'confirmatory-test',
    term: 'Confirmatory test',
    definition:
      'A second, more specific analysis used to confirm a positive screening result, usually by mass spectrometry. A screening result on its own is generally treated as presumptive.',
    aliases: ['confirmatory', '**confirmed**'],
  },
  {
    id: 'cut-off',
    term: 'Cut-off',
    definition:
      'The concentration at or above which a laboratory reports a result as positive. Cut-offs differ between sample types, tests and guidelines, so a result should always be read against the cut-off actually applied.',
    aliases: ['cut-off'],
  },
  {
    id: 'drug-driving-limits',
    term: 'Drug driving limits',
    definition:
      'In England and Wales, section 5A of the Road Traffic Act 1988 sets blood limits for a list of specified drugs, such as cannabis and cocaine. Drugs without a limit are dealt with under the separate offence of driving while unfit through drink or drugs, which requires evidence of impairment.',
    aliases: ['drug driving'],
    related: { label: 'Nitrous oxide roadside testing', href: '/insights/nitrous-oxide-roadside-testing/' },
  },
  {
    id: 'etg',
    term: 'EtG',
    expansion: 'Ethyl glucuronide',
    definition:
      'A minor breakdown product of alcohol (ethanol) that is incorporated into hair and also found in urine. Hair EtG is used as a marker of alcohol consumption over a period of months, and is interpreted against consensus cut-offs published by the Society of Hair Testing.',
    aliases: ['EtG'],
  },
  {
    id: 'experts-duty',
    term: 'Expert’s duty to the court',
    definition:
      'An expert’s overriding duty is to help the court on matters within their expertise, and this overrides any obligation to the party instructing or paying them. The duty is set out in Part 35 of the Civil Procedure Rules, Part 25 of the Family Procedure Rules and Part 19 of the Criminal Procedure Rules.',
    aliases: ['duty to the court'],
    related: { label: 'Expert witness services', href: '/expert-witness/' },
  },
  {
    id: 'external-contamination',
    term: 'External contamination',
    definition:
      'Drug that reaches the hair from the environment, for example smoke or contact with contaminated hands or surfaces, rather than through the body after use. Laboratories use washing steps and markers such as metabolites to help tell contamination from use.',
    aliases: ['external contamination'],
  },
  {
    id: 'faee',
    term: 'FAEE',
    expansion: 'Fatty acid ethyl esters',
    definition:
      'Compounds formed when alcohol combines with fatty acids, which are deposited into hair mainly through sebum. Hair FAEE results are often considered alongside EtG, and can be affected by hair products and cosmetic treatments.',
    aliases: ['FAEE'],
  },
  {
    id: 'gc-ms',
    term: 'GC-MS',
    expansion: 'Gas chromatography with mass spectrometry',
    definition:
      'An analytical technique that separates the compounds in a sample by gas chromatography and identifies them by mass spectrometry. It is widely used to confirm and measure drugs and alcohol markers.',
    aliases: ['GC-MS'],
  },
  {
    id: 'hydroxycocaine',
    term: 'Hydroxycocaine',
    definition:
      'Compounds formed when the body breaks down cocaine. Finding them in hair alongside cocaine supports use of the drug rather than external contamination alone.',
    aliases: ['hydroxycocaine'],
  },
  {
    id: 'immunoassay',
    term: 'Immunoassay',
    definition:
      'A fast screening test that uses antibodies to detect a drug or drug class. Immunoassays can cross-react with related substances and often miss newer drugs, so positive results are normally confirmed by mass spectrometry.',
    aliases: ['immunoassay'],
    related: { label: 'Brorphine and the ‘orphine’ class', href: '/insights/brorphine-and-the-orphine-class/' },
  },
  {
    id: 'iso-15189',
    term: 'ISO 15189',
    definition:
      'The international standard for quality and competence in medical laboratories. In the UK, laboratories are accredited against it by UKAS.',
    aliases: ['ISO 15189'],
    related: { label: 'Laboratory consultancy', href: '/consultancy/' },
  },
  {
    id: 'iso-iec-17025',
    term: 'ISO/IEC 17025',
    definition:
      'The international standard for the competence of testing and calibration laboratories. Many forensic and hair testing laboratories are accredited against it. Accreditation applies to a defined scope of tests, not to everything a laboratory does.',
    aliases: ['ISO/IEC 17025', 'ISO 17025'],
  },
  {
    id: 'iso-22870',
    term: 'ISO 22870',
    definition:
      'An earlier standard for point-of-care testing, where testing takes place near the patient. ISO 15189:2022 now incorporates point-of-care testing requirements for medical laboratories.',
    aliases: ['ISO 22870'],
    related: { label: 'Laboratory consultancy', href: '/consultancy/' },
  },
  {
    id: 'lc-ms-ms',
    term: 'LC-MS/MS',
    expansion: 'Liquid chromatography with tandem mass spectrometry',
    definition:
      'An analytical technique that separates compounds by liquid chromatography and identifies them with two stages of mass spectrometry. It is highly specific and sensitive, and is the usual method for confirming many drugs, including newer synthetic substances.',
    aliases: ['LC-MS/MS'],
  },
  {
    id: 'lod',
    term: 'Limit of detection',
    expansion: 'LOD',
    definition:
      'The lowest concentration at which a method can reliably show that a substance is present. Below this level, a negative result means the substance was not detected, not that it was absent.',
    aliases: ['limit of detection', 'limits of detection'],
  },
  {
    id: 'loq',
    term: 'Limit of quantification',
    expansion: 'LOQ',
    definition:
      'The lowest concentration a method can measure with acceptable accuracy and precision. Results below the LOQ may show presence but should not be relied on as an exact amount.',
    aliases: ['limit of quantification'],
  },
  {
    id: 'method-validation',
    term: 'Method validation',
    definition:
      'The documented testing that shows an analytical method is fit for its purpose, covering points such as accuracy, precision, selectivity, limits of detection and quantification, and stability.',
    aliases: ['**Validation.**', 'method validation'],
  },
  {
    id: 'nitazenes',
    term: 'Nitazenes',
    definition:
      'A group of synthetic opioids, chemically different from fentanyl, some of which are reported to be far more potent than heroin. They may not be detected by routine screening and usually need targeted mass spectrometry.',
    aliases: ['nitazenes'],
  },
  {
    id: 'nps',
    term: 'New psychoactive substances',
    expansion: 'NPS',
    definition:
      'Drugs designed or adopted to mimic the effects of established drugs, such as synthetic opioids, cannabinoids and stimulants. New compounds appear frequently, so a laboratory’s test menu may not include the latest ones.',
    aliases: ['novel synthetic opioids', 'New substances appear'],
  },
  {
    id: 'oral-fluid',
    term: 'Oral fluid',
    definition:
      'Saliva collected from the mouth, often with a swab. Oral fluid tests generally reflect recent drug use, over hours to a day or two, and are used in roadside and workplace testing.',
    aliases: ['oral fluid'],
  },
  {
    id: 'peth',
    term: 'PEth',
    expansion: 'Phosphatidylethanol',
    definition:
      'A compound that forms in red blood cell membranes only when alcohol is present. Measured in blood, it reflects alcohol consumption over roughly the previous few weeks, and can add to hair results.',
    aliases: ['PEth'],
  },
  {
    id: 'post-mortem-redistribution',
    term: 'Post-mortem redistribution',
    definition:
      'Changes in drug concentrations in blood after death, as drugs move between organs, tissues and blood. It can make post-mortem blood results hard to interpret, especially from sites near the heart, which is why blood from a peripheral site such as the femoral vein is preferred.',
    aliases: ['post-mortem redistribution'],
  },
  {
    id: 'segmental-hair-analysis',
    term: 'Segmental hair analysis',
    definition:
      'Cutting a hair sample into sections, often about one centimetre long, and analysing each one separately. Because head hair grows on average about one centimetre a month, it can give an approximate picture of use over time, with some uncertainty about exact timing.',
    aliases: ['segmental analysis'],
  },
  {
    id: 'single-joint-expert',
    term: 'Single joint expert',
    definition:
      'An expert who provides evidence on behalf of two or more parties in the same proceedings. The expert owes a duty to the court.',
    aliases: ['single joint expert', 'Single joint expert'],
    related: { label: 'Expert witness services', href: '/expert-witness/' },
  },
  {
    id: 'soht',
    term: 'Society of Hair Testing',
    expansion: 'SoHT',
    definition:
      'An international scientific society that publishes consensus guidance on hair testing for drugs and alcohol, including recommended cut-offs and interpretation. Its guidance is widely referred to in UK expert reports.',
    aliases: ['Society of Hair Testing'],
  },
  {
    id: 'ukas',
    term: 'UKAS',
    expansion: 'United Kingdom Accreditation Service',
    definition:
      'The UK’s national accreditation body. It assesses laboratories against standards such as ISO 15189 and ISO/IEC 17025, and publishes the scope of tests each laboratory is accredited for.',
    aliases: ['UKAS', 'laboratory accredited', 'laboratory was accredited'],
  },
];

export const footer = {
  bio: 'Independent forensic toxicology expert witness and laboratory consultant. Based in Bath, working across the UK and internationally.',
};

export const notFound = {
  title: 'This page could not be found',
  text: 'The page may have moved, or the link may be wrong. These pages may help:',
};

/** Call to action band at the bottom of the home page. */
export const finalCta = {
  title: 'Speak to Dr Breidi',
  text: 'Describe the help you need and any deadlines. Please leave out confidential case details.',
  primary: { label: 'Get in touch', href: '/contact/' },
  secondary: { label: 'View qualifications', href: '/about/#credentials-title' },
};

/* ---------------------------------------------------------------------------
 * Practice guides. Reference pages, separate from Dr Breidi’s signed Insights.
 * Links to glossary entries use their ids. Sources appear on the relevant page.
 * ------------------------------------------------------------------------- */

export const guideLibrary = {
  label: 'Guides',
  featured: ['instructing-a-toxicology-expert', 'peth-blood-test-and-hair-etg', 'iso-15189-gap-analysis'],
  title: 'Forensic toxicology guides',
  intro: 'Find answers to questions about instructing an expert, interpreting results and running a testing service.',
  description: 'Practical forensic toxicology guides for UK solicitors, barristers and laboratory teams, from expert instructions to hair testing and laboratory quality.',
  browse: 'Browse by topic',
  search: 'Search guides',
  placeholder: 'Try hair testing, PEth or ISO 15189',
  clear: 'Clear search',
  count: 'Guides found',
  empty: 'No guides match this search. Try a shorter phrase or clear your search.',
  all: 'All guides',
  related: 'Related guides',
  terms: 'Key terms',
  example: 'An example',
  sources: 'Sources and further reading',
  profile: 'Qualifications and experience',
  note: 'For general information only. A case-specific opinion requires a review of the evidence.',
  location: 'Dr Breidi is based in Bath, England, and accepts instructions across the UK and internationally.',
};

export const guideGroups = {
  instructions: { name: 'Instructing an expert', icon: 'briefcase', service: 'expertWitness' },
  family: { name: 'Hair and alcohol testing', icon: 'test-tubes', service: 'expertWitness' },
  reports: { name: 'Laboratory results', icon: 'file-search', service: 'expertWitness' },
  cases: { name: 'Driving, criminal cases and inquests', icon: 'landmark', service: 'expertWitness' },
  quality: { name: 'Laboratory quality', icon: 'microscope', service: 'consultancy' },
  learning: { name: 'Training for legal teams', icon: 'graduation', service: 'training' },
} as const;

export const guideSources = {
  family: { label: 'Family Procedure Rules, Part 25, experts and assessors', href: 'https://www.justice.gov.uk/courts/procedure-rules/family/parts/part_25' },
  evidence: { label: 'Crown Prosecution Service, expert evidence', href: 'https://www.cps.gov.uk/prosecution-guidance/expert-evidence' },
  hair: { label: 'Society of Hair Testing, consensus documents', href: 'https://www.soht.org/consensus' },
  alcohol: { label: 'ARUP Consult, alcohol use biomarkers', href: 'https://arupconsult.com/content/alcohol-abuse' },
  drugs: { label: 'ARUP Consult, drug testing', href: 'https://arupconsult.com/content/drug-testing' },
  regulator: { label: 'Forensic Science Regulator, statutory code of practice, version 2', href: 'https://www.gov.uk/government/publications/forensic-science-activities-statutory-code-of-practice-version-2/forensic-science-activities-statutory-code-of-practice-version-2-accessible' },
  driving: { label: 'Crown Prosecution Service, drink and drug driving', href: 'https://www.cps.gov.uk/prosecution-guidance/road-traffic-drink-and-drug-driving' },
  calculation: { label: 'Forensic Science Regulator, alcohol back calculation', href: 'https://www.gov.uk/government/publications/alcohol-back-calculation-for-road-traffic-investigations' },
  inquest: { label: 'PubMed, interpretation of post-mortem forensic toxicology results', href: 'https://pubmed.ncbi.nlm.nih.gov/23197673/' },
  standards: { label: 'UKAS, laboratory accreditation requirements', href: 'https://www.ukas.com/resources/publications/laboratory-accreditation/' },
  poct: { label: 'UKAS, point-of-care testing accreditation', href: 'https://www.ukas.com/accreditation/standards/poct/' },
  methods: { label: 'Eurachem, The Fitness for Purpose of Analytical Methods (PDF)', href: 'https://www.eurachem.org/images/stories/Guides/pdf/MV_guide_3rd_ed_V1_EN.pdf' },
  instructions: { label: 'Dr Breidi’s expert witness services and fees', href: '/expert-witness/' },
  courses: { label: 'Dr Breidi’s CPD webinar and recent teaching', href: '/training/' },
} as const;

export interface Guide {
  slug: string;
  group: keyof typeof guideGroups;
  trainingResource?: boolean;
  caseArea?: string;
  title: string;
  description: string;
  question: string;
  answer: string;
  heading: string;
  detail: string;
  checklist: string;
  points: string[];
  example: string;
  terms: string[];
  sources: (keyof typeof guideSources)[];
}

export const guides: Guide[] = [
  {
    slug: 'instructing-a-toxicology-expert',
    group: 'instructions',
    title: 'Instructing a toxicology expert witness in the UK',
    description: 'What to put in a first enquiry to Dr Breidi, when to send the laboratory bundle and how to agree the scope of a toxicology report.',
    question: 'How do I instruct a toxicology expert witness?',
    answer: 'Send a brief outline of the proceedings, the scientific question and the relevant dates. Dr Breidi can then check for conflicts, estimate the work and agree a timetable. Leave confidential details and case papers out of the first message.',
    heading: 'Separate the enquiry from the instruction',
    detail: 'An initial enquiry establishes whether the work can be taken on. A letter of instruction sets out the agreed questions and the material available to answer them. If a laboratory has already given an opinion, identify the particular conclusion in dispute. That helps distinguish a review of an existing report from a request for a fresh interpretation of the results.',
    checklist: 'Include in the first enquiry',
    points: ['The type of proceedings and whether the proposed instruction is joint.', 'The sample types and approximate volume of reports or other records.', 'The question the court needs help with, in neutral language.', 'The report deadline and any separate dates for questions or attendance.'],
    example: 'A useful opening might be “We have two hair reports covering overlapping periods. Can you assess whether their conclusions about timing are consistent?” This identifies a task without naming anyone involved.',
    terms: ['experts-duty', 'single-joint-expert'],
    sources: ['instructions'],
  },
  {
    slug: 'toxicology-letter-of-instruction',
    group: 'instructions',
    title: 'Letter of instruction for a toxicology report',
    description: 'A practical structure for a toxicology letter of instruction, including disputed facts, the evidence bundle and focused questions for the expert.',
    question: 'What should a toxicology letter of instruction contain?',
    answer: 'Identify the issues, the documents supplied, any disputed assumptions and the questions for the expert. Give each question a number so that the reader can match it to the eventual opinion.',
    heading: 'Keep alternative accounts visible',
    detail: 'A single chronology can accidentally present one person’s account as agreed fact. If two accounts differ, state the source of each and ask whether the scientific interpretation changes under either account. Include the relevant directions from the court and distinguish the date for the report from the hearing date.',
    checklist: 'A structure for the letter',
    points: ['Scope. Describe the proceedings and identify the area of scientific expertise required.', 'Material. List each laboratory report by date and version, with page references to the supporting records.', 'Assumptions. Identify agreed facts, competing accounts and gaps in the chronology.', 'Questions. Ask what the findings support, what alternatives remain and what further information could help.'],
    example: 'Instead of asking an expert to confirm an account, ask “Which findings are consistent with each account, and can the laboratory data distinguish between them?”',
    terms: ['experts-duty', 'chain-of-custody'],
    sources: ['instructions', 'family'],
  },
  {
    slug: 'toxicology-report-fees-and-timescales',
    group: 'instructions',
    title: 'Toxicology report fees, legal aid and timescales',
    description: 'How Dr Breidi estimates report fees, what affects turnaround, how to flag a hearing deadline and when to mention legal aid funding.',
    question: 'How much does a toxicology report cost and how long does it take?',
    answer: 'Dr Breidi provides a written estimate based on the documents and the questions. He accepts privately funded and legal aid instructions. A straightforward report may need around two hours of expert work, while a complex review can take more than 20 hours.',
    heading: 'Expert hours and calendar time',
    detail: 'The estimated hours describe the work involved. The delivery date also depends on availability and when the necessary material arrives. Dr Breidi usually replies to initial enquiries the same working day. A delivery date is agreed separately before instruction. Where funding approval is pending, make that clear in the enquiry.',
    checklist: 'How to request a useful estimate',
    points: ['Give an approximate page count and identify the number of laboratory reports.', 'List the disputed questions and flag any underlying data that still need to be obtained.', 'Give the report deadline and hearing date separately.', 'Mention any anticipated written questions, conference or court attendance.'],
    example: 'Two bundles of the same length can involve different work. One may require a review of a single conclusion. Another may involve reconciling several laboratories’ results across different sample types.',
    terms: ['experts-duty'],
    sources: ['instructions'],
  },
  {
    slug: 'single-joint-toxicology-expert',
    group: 'instructions',
    caseArea: 'family-law-hair-strand-testing',
    title: 'Single joint toxicology experts in family cases',
    description: 'How to organise common questions, different accounts and laboratory records for a single joint toxicology expert in family proceedings.',
    question: 'What does a single joint toxicology expert do?',
    answer: 'A single joint expert gives independent evidence on behalf of two or more parties. In a family case, the toxicologist can explain which interpretations of the test results are supported and where the evidence leaves uncertainty.',
    heading: 'Agree the scientific issue',
    detail: 'In England and Wales, Part 25 of the Family Procedure Rules addresses expert evidence, including instructions to a single joint expert. Follow the directions in the particular proceedings. A practical way to prepare the scientific material is to make a common index of reports and a separate list of disputed facts.',
    checklist: 'Questions for a joint instruction',
    points: ['Which samples cover the period identified by the court?', 'Where do the parties agree on collection dates, treatment of hair or other relevant history?', 'Would either account change the interpretation of a disputed finding?', 'Which uncertainties would remain even if the missing documents became available?'],
    example: 'If parties disagree about when hair was treated, set out both dates and ask the expert to consider each. The report can explain the effect of the assumption without deciding which account is true.',
    terms: ['single-joint-expert', 'experts-duty'],
    sources: ['family', 'instructions'],
  },
  {
    slug: 'segmental-hair-testing-timeline',
    group: 'family',
    caseArea: 'family-law-hair-strand-testing',
    title: 'Hair strand testing and approximate timelines',
    description: 'How to read dates in a segmental hair test, identify the end nearest the scalp and understand why sections cannot establish an exact date of use.',
    question: 'Can a hair strand test show the date of drug use?',
    answer: 'Segmental testing can suggest a broad pattern over time. It cannot reliably identify the day a substance was taken. The dates assigned to sections of head hair are estimates based on growth and the way the sample was collected.',
    heading: 'Read the measurements before the dates',
    detail: 'Start with the collection date, the site of collection and the length of each section. Head hair grows at roughly one centimetre a month on average, with variation between people and individual hairs. A laboratory may analyse several centimetres together. A single combined result cannot tell you which part of that length accounts for the finding.',
    checklist: 'Check the timeline on the report',
    points: ['Identify which end was nearest the scalp and how each segment was labelled.', 'Check whether the period in question falls near a boundary between segments.', 'Look for any gap between the scalp and the point where the sample was cut.', 'Ask how the interpretation would change if the estimated periods overlapped.'],
    example: 'A report assigns adjacent sections to March and April. If the disputed event was near the end of March, those labels alone cannot place the event on one side of the month boundary.',
    terms: ['segmental-hair-analysis', 'soht'],
    sources: ['hair'],
  },
  {
    slug: 'hair-test-external-contamination',
    group: 'family',
    caseArea: 'family-law-hair-strand-testing',
    title: 'External contamination in hair drug testing',
    description: 'How washing records, drug metabolites and the pattern of findings help an expert assess external contamination in a disputed hair drug test.',
    question: 'Can a positive hair test be explained by external contamination?',
    answer: 'It is a possibility to assess. A substance may reach hair through environmental contact. Interpretation depends on the drug, the compounds found alongside it, the laboratory’s procedures and the wider evidence.',
    heading: 'Follow the reasoning from detection to use',
    detail: 'A laboratory can identify a compound in a sample. Explaining how it got there is a separate question. Washing can reduce material on the surface. The presence and relative amounts of metabolites can provide further information. The significance of each finding depends on the particular drug and method, so the report should explain the weight given to each observation.',
    checklist: 'Questions for a disputed finding',
    points: ['Which parent drug and which metabolites were actually measured?', 'What did the laboratory record about cleaning the sample and any wash analysis?', 'Which results support consumption, and what are the limits of that evidence?', 'How does the proposed explanation fit the other samples or records?'],
    example: 'Where a summary lists only “cocaine positive”, ask for the individual findings and the reasoning behind the conclusion about use. The summary alone does not show how the alternative of contamination was assessed.',
    terms: ['external-contamination', 'hydroxycocaine', 'cut-off'],
    sources: ['hair'],
  },
  {
    slug: 'hair-treatments-and-test-results',
    group: 'family',
    caseArea: 'family-law-hair-strand-testing',
    title: 'Hair dye, bleaching and toxicology results',
    description: 'What cosmetic treatment history can add to a hair test review and how to assess changes in drug or alcohol markers between samples.',
    question: 'How can cosmetic treatment affect a hair test?',
    answer: 'Some treatments can reduce measured concentrations of particular drugs or alcohol markers in hair. The size of any effect is uncertain. A change between two results needs to be considered alongside the treatment history and the method used.',
    heading: 'Build a treatment history for each sample',
    detail: 'A note saying “coloured hair” leaves several questions unanswered. It matters whether treatment involved the whole length, the roots or only part of the hair. A later collection can contain both previously treated hair and new growth. The expert needs to know which sections were analysed before comparing the two reports.',
    checklist: 'Information that helps a review',
    points: ['The dates of collection and the lengths analysed in each report.', 'Any recorded dates and types of cosmetic treatment, with uncertainty identified.', 'Observations made by the collector and any comments by the laboratory.', 'Other evidence covering a similar period, including a different type of sample if available.'],
    example: 'If a second hair result is lower, ask which explanations are supported by the evidence. A reported treatment history alone cannot establish how much of the change it explains.',
    terms: ['segmental-hair-analysis', 'etg', 'faee'],
    sources: ['hair'],
  },
  {
    slug: 'peth-blood-test-and-hair-etg',
    group: 'family',
    caseArea: 'family-law-hair-strand-testing',
    title: 'PEth blood tests and hair EtG compared',
    description: 'How PEth in blood and EtG in hair reflect different periods of alcohol exposure, and what to check when results appear to disagree.',
    question: 'Why might blood PEth and hair EtG results differ?',
    answer: 'The tests measure different markers in different samples. Blood PEth generally reflects alcohol exposure over recent weeks. Hair EtG can cover a longer period, often months, depending on the section analysed. The findings can therefore differ even when both tests are accurate.',
    heading: 'Put both samples on one calendar',
    detail: 'PEth is phosphatidylethanol, a compound formed in red blood cells in the presence of alcohol. EtG is ethyl glucuronide, a breakdown product of alcohol. Record the collection dates and the periods each report addresses. The time spans are approximate. Directly comparing the numerical values of the two markers has no useful meaning.',
    checklist: 'Before treating the findings as inconsistent',
    points: ['Check that the EtG sample was hair, as EtG can also be measured in urine.', 'Identify the length and position of the hair section and any cosmetic treatment.', 'Check which intervals overlap and which are covered by only one result.', 'Ask which parts of the reported drinking history each test can address.'],
    example: 'A hair sample covers a broad period before a reported change in drinking. A blood sample taken several weeks later may mainly reflect the period after the change. The two reports address different parts of the history.',
    terms: ['peth', 'etg', 'cdt', 'faee'],
    sources: ['alcohol', 'hair'],
  },
  {
    slug: 'drug-screening-and-confirmation',
    trainingResource: true,
    group: 'reports',
    title: 'Drug screening and confirmatory testing',
    description: 'How to distinguish a presumptive drug screen from a confirmed finding, check what the laboratory identified and follow up on a disputed result.',
    question: 'Is a positive drug screen a confirmed result?',
    answer: 'An initial immunoassay screen gives a presumptive result. A more specific analysis can establish which substance was identified. Look for the laboratory’s method and the individual findings before relying on a summary marked positive.',
    heading: 'Read across the rows of the report',
    detail: 'A screening method may respond to a group of related substances. A confirmation method may cover named individual compounds. Look at the scope of both methods and check that the sample identifiers match. If the results differ, ask whether the two tests were looking for the same substances at comparable reporting thresholds.',
    checklist: 'What to ask the laboratory',
    points: ['Does the first result refer to a particular compound or a class of drugs?', 'Which method was used for confirmation, and which compounds did it cover?', 'Is the reported finding qualitative or is there a measured concentration?', 'Does the final report make clear which result was used for interpretation?'],
    example: 'A screening row says “opiates” and a separate table lists individual substances. Read the table and method notes before attributing the class result to any particular drug.',
    terms: ['immunoassay', 'confirmatory-test', 'lc-ms-ms', 'gc-ms'],
    sources: ['drugs'],
  },
  {
    slug: 'drug-test-cut-offs-lod-loq',
    group: 'reports',
    title: 'Drug test cut-offs, LOD and LOQ explained',
    description: 'Distinguish a reporting cut-off from a detection or quantification limit and understand the meaning of “below threshold” on a toxicology report.',
    question: 'What is the difference between a cut-off, LOD and LOQ?',
    answer: 'A cut-off is a decision threshold. The limit of detection (LOD) concerns whether the method can reliably detect a substance. The limit of quantification (LOQ) concerns whether it can measure an amount with acceptable performance.',
    heading: 'What the laboratory is saying',
    detail: 'The words “negative”, “not detected” and “below the reporting threshold” may describe different situations. The report’s definitions determine which one applies. When a concentration is reported, read the unit and the specimen type alongside it. Thresholds for different tests can serve different purposes.',
    checklist: 'Checks before comparing two reports',
    points: ['Find the exact substance, units and sample type in both reports.', 'Identify whether the value shown is a result, a method limit or a reporting cut-off.', 'Check the laboratory’s definition of a negative result.', 'Ask how uncertainty affects the interpretation of a finding close to a threshold.'],
    example: '“Detected below the LOQ” indicates that the laboratory has evidence of presence but cannot give a reliable precise amount at that level. Treating the finding as zero would lose that distinction.',
    terms: ['cut-off', 'lod', 'loq', 'method-validation'],
    sources: ['methods', 'drugs'],
  },
  {
    slug: 'toxicology-chain-of-custody',
    group: 'reports',
    title: 'Chain of custody in toxicology reports',
    description: 'Trace a specimen from collection to reporting, match sample identifiers and frame questions about gaps in the chain of custody.',
    question: 'How can I check the chain of custody of a toxicology sample?',
    answer: 'Trace the specimen identifier from the collection record through receipt, laboratory handling and the final report. Where an identifier changes, look for a record linking the two numbers.',
    heading: 'Distinguish a missing document from an unexplained event',
    detail: 'The papers supplied to a solicitor may contain only part of the record. A missing page in a bundle does not establish that the laboratory lost track of the sample. Identify the particular handover or change of identifier that cannot be followed. Ask for the contemporaneous record and an explanation of any departure from the usual process.',
    checklist: 'Records to compare',
    points: ['Collection date, specimen description, seal and identifier on the collection form.', 'Dispatch and receipt entries, including any remarks on the condition of the specimen.', 'The link between the original number and the laboratory’s internal reference.', 'The identifiers on the analytical record, report and any amended version.'],
    example: 'A collection form and report carry different numbers. A receipt log linking both may resolve the issue. If there is no link, ask what other evidence supports identification of the sample.',
    terms: ['chain-of-custody', 'confirmatory-test'],
    sources: ['regulator'],
  },
  {
    slug: 'independent-toxicology-report-review',
    group: 'reports',
    title: 'Independent review of a toxicology report',
    description: 'How to focus a second opinion on the disputed part of a laboratory or expert report and identify the supporting records needed for review.',
    question: 'What can an independent review of a toxicology report clarify?',
    answer: 'A review can examine whether the laboratory findings support the opinion expressed. It can identify missing information, assess alternative interpretations and explain whether resolving a particular uncertainty could affect the conclusion.',
    heading: 'Locate the point of disagreement',
    detail: 'Start with the sentence that matters to the case. Work backwards to the result on which it depends and the assumption connecting the two. A dispute about sample identity requires different records from a dispute about the period a sample represents. Focusing on the disputed step helps define the scope of the review.',
    checklist: 'Prepare a review request',
    points: ['Identify the report, version, page and disputed passage.', 'Provide the original questions and the laboratory tables cited in the opinion.', 'Distinguish any challenge to the measurement from disagreement about its meaning.', 'Ask what additional records, if any, would allow a firmer opinion.'],
    example: 'A report describes a finding as evidence of repeated use. The review question could be “What features of the results support a conclusion about frequency, and what other patterns could produce similar findings?”',
    terms: ['experts-duty', 'chain-of-custody', 'cut-off'],
    sources: ['instructions', 'evidence'],
  },
  {
    slug: 'alcohol-back-calculation',
    group: 'cases',
    caseArea: 'drink-and-drug-driving',
    title: 'Alcohol back calculation in driving cases',
    description: 'What an alcohol back calculation can estimate, why the timing of the last drink matters and which records help an expert assess the range.',
    question: 'Can a later alcohol result establish the level at the time of driving?',
    answer: 'A toxicologist may be able to estimate a range for the earlier time. The reliability of the estimate depends on the timing of drinking, the sample and the assumptions made about absorption and elimination.',
    heading: 'Separate recorded times from estimates',
    detail: 'Start with the time of driving and the time of the evidential sample. Record the source of each time. If drinking ended close to the incident, absorption may still have been taking place. An expert needs to explain whether a calculation is appropriate in those circumstances and how sensitive the estimate is to the chronology.',
    checklist: 'Build a chronology for the expert',
    points: ['Record the time of the incident and the source of that information.', 'Identify the sample type, time, reported result and units.', 'List the reported drinks and the times they were started and finished.', 'Mark disputed timings and any alcohol reportedly consumed after driving.'],
    example: 'A witness gives a time for the last drink and a receipt records when it was purchased. These describe different events. Keep both entries in the chronology and identify the uncertainty about when the drink was finished.',
    terms: ['experts-duty', 'chain-of-custody'],
    sources: ['calculation', 'driving'],
  },
  {
    slug: 'drug-driving-results-and-impairment',
    group: 'cases',
    caseArea: 'drink-and-drug-driving',
    title: 'Drug driving results, limits and impairment',
    description: 'Understand the difference between a drug concentration and evidence of impairment in England and Wales, including the role of prescription records.',
    question: 'Does a positive drug driving test establish impairment?',
    answer: 'A result establishes a finding in a particular sample. In England and Wales, comparison with a specified drug limit and assessment of whether driving ability was impaired are separate questions. A concentration alone cannot resolve every question about behaviour.',
    heading: 'Identify the question for the toxicologist',
    detail: 'A laboratory report can provide the identity and concentration of a drug at sampling. An opinion about effects at an earlier time also needs the chronology and relevant observations. Where a medicine was prescribed, the prescription and the reported timing of use provide context. The legal significance of those facts is a matter for the legal team and court.',
    checklist: 'Material for a focused opinion',
    points: ['The final laboratory findings and any separate preliminary result.', 'Times of driving, observations and sample collection.', 'Contemporaneous observations and any competing explanations for them.', 'Relevant medication records and the reported pattern of use.'],
    example: 'Ask separately “What was measured in this sample?” and “How far can that result help explain the recorded observations at the earlier time?” Each question calls for different evidence.',
    terms: ['drug-driving-limits', 'oral-fluid', 'confirmatory-test'],
    sources: ['driving'],
  },
  {
    slug: 'negative-toxicology-report',
    group: 'cases',
    caseArea: 'criminal-toxicology',
    title: 'Negative toxicology results in criminal cases',
    description: 'How to assess the scope of a negative toxicology report in a criminal case by checking the sample, test panel, reporting limits and timing.',
    question: 'What does a negative toxicology report rule out?',
    answer: 'A negative finding relates to the substances covered by the analysis, the sample provided and the criteria used to report the result. It cannot exclude every possible exposure or establish a person’s condition at an earlier time.',
    heading: 'Identify the scope of the test',
    detail: 'A summary may use a broad label such as “drug screen”. The laboratory’s test list and method notes are more informative. If a specific substance is at issue, establish whether the laboratory examined it and how the finding was reported. Consider the timing of the available samples in relation to the event.',
    checklist: 'Questions before relying on a negative finding',
    points: ['Which specimens were collected and when?', 'Which substances did the laboratory include in the analysis at that date?', 'How does the laboratory define a negative finding for this test?', 'What can the finding contribute to the particular question about the incident?'],
    example: 'A summary states that a screen was negative. If a later opinion refers to a named compound, check whether the original test included it before treating the two statements as contradictory.',
    terms: ['immunoassay', 'lod', 'cut-off', 'nps'],
    sources: ['drugs', 'evidence'],
  },
  {
    slug: 'post-mortem-toxicology-inquests',
    group: 'cases',
    caseArea: 'post-mortem-toxicology',
    title: 'Post-mortem toxicology reports at inquests',
    description: 'Questions families and solicitors can ask about sampling sites, drug concentrations and uncertainty when reading a toxicology report for an inquest.',
    question: 'How should a family read a post-mortem toxicology report?',
    answer: 'First identify what was found, in which sample and where that sample was taken. The toxicologist can explain the possible contribution of the findings. A table of drug concentrations alone cannot establish the cause of death.',
    heading: 'Why the sampling site matters',
    detail: 'After death some substances can move between tissues and blood. This is called post-mortem redistribution. Results from different sampling sites may therefore differ. A careful interpretation considers the sample alongside the medical history, other substances, circumstances and post-mortem findings.',
    checklist: 'Questions to take to a discussion',
    points: ['Does the report identify the type of specimen and the sampling site?', 'Could changes after death affect the particular substance measured?', 'How were medicines, possible tolerance and combined effects considered?', 'What conclusions remain uncertain when all the available evidence is considered?'],
    example: 'Two blood samples taken from different sites give different concentrations. Ask why the expert placed more weight on one finding and whether using the other would alter the opinion.',
    terms: ['post-mortem-redistribution', 'chain-of-custody'],
    sources: ['inquest'],
  },
  {
    slug: 'iso-15189-gap-analysis',
    group: 'quality',
    title: 'ISO 15189 gap analysis for medical laboratories',
    description: 'Plan an ISO 15189 readiness review, identify evidence for the proposed scope and turn findings into actions before an assessment.',
    question: 'What should an ISO 15189 gap analysis cover?',
    answer: 'Start with the medical laboratory’s intended scope. Compare the procedures, records and observed work for those activities with the applicable requirements. Record gaps, their possible consequences and what will demonstrate that each action was effective.',
    heading: 'Trace a result through the service',
    detail: 'Choose a representative request and follow its records from receipt to the authorised result. Compare what the procedure describes with what staff can demonstrate. This can reveal problems at handovers that are easy to miss in a document review. Readiness advice and the accreditation decision are separate functions. UKAS assesses accreditation in the UK.',
    checklist: 'A useful record for each finding',
    points: ['Identify the service, site, requirement and evidence examined.', 'Describe the gap precisely and explain its possible impact on the result or patient.', 'Name the person responsible, the action and the target date.', 'Agree how someone will check that the change works in practice.'],
    example: 'A revised reporting procedure is available, but a second site still uses an earlier template. A useful follow-up would examine reports produced at both sites after the change.',
    terms: ['iso-15189', 'ukas'],
    sources: ['standards'],
  },
  {
    slug: 'point-of-care-testing-iso-15189',
    group: 'quality',
    title: 'Point-of-care testing under ISO 15189:2022',
    description: 'How ISO 15189:2022 relates to ISO 22870 and what clinics can review when organising oversight of point-of-care testing across sites.',
    question: 'Where does point-of-care testing fit under ISO 15189:2022?',
    answer: 'ISO 15189:2022 incorporates requirements for point-of-care testing in medical laboratory services. Teams working from older ISO 22870 documents should check their arrangements against the current requirements and the scope of their service.',
    heading: 'Make responsibilities visible at each location',
    detail: 'Testing near a patient can involve several teams. Map who oversees the service, who can perform each activity, how staff competence is recorded and where results are reviewed. Look particularly at changes in personnel, locations or equipment. A central policy is useful only if local staff know how it applies to them.',
    checklist: 'Questions for a multi-site review',
    points: ['Which sites, devices and examinations are included in the proposed scope?', 'Who keeps local operator authorisations and competence records up to date?', 'How does each site escalate a quality concern and record the response?', 'Can a reviewer follow a reported result back to its originating site and record?'],
    example: 'When a clinic adds another location, compare its responsibilities and evidence with those of the established service. Identify which arrangements are shared and which need local confirmation.',
    terms: ['iso-15189', 'iso-22870', 'ukas'],
    sources: ['poct', 'standards'],
  },
  {
    slug: 'toxicology-method-validation-review',
    group: 'quality',
    title: 'Reviewing toxicology method validation',
    description: 'How a laboratory can review whether its validation evidence supports the intended sample type, reporting range and use of a toxicology result.',
    question: 'How do you assess whether a toxicology method is fit for purpose?',
    answer: 'Define the decision the result will support. Compare that intended use with the validation evidence for the substance, specimen, reporting range and performance needed. Record any limits on the conclusions the laboratory can report.',
    heading: 'Start with the claim made on the report',
    detail: 'Identifying a substance and reporting a numerical concentration are different claims. An assessment of a quantitative method needs evidence about the quality of the measurements across the relevant range. The review should explain how performance criteria were chosen and whether the available evidence supports those criteria.',
    checklist: 'Questions for a validation file review',
    points: ['Which samples, substances and uses does the file explicitly cover?', 'Where are the performance criteria and their rationale recorded?', 'How do the data support the detection and quantification limits stated in the report?', 'Which changes to the service would prompt a review of the existing evidence?'],
    example: 'A service proposes reporting numerical values where it previously reported presence only. Ask which records demonstrate the reliability of those numbers over the proposed range.',
    terms: ['method-validation', 'lod', 'loq', 'lc-ms-ms'],
    sources: ['methods'],
  },
  {
    slug: 'checking-ukas-accreditation-scope',
    group: 'quality',
    title: 'Checking the scope of UKAS accreditation',
    description: 'How to compare a laboratory report with the scope of accreditation, including the relevant site, activity, sample type and date.',
    question: 'Does UKAS accreditation cover every test a laboratory offers?',
    answer: 'Accreditation relates to a defined scope. Check which organisation and location performed the work and whether the particular activity is covered. A reference to accreditation on a report is only the starting point.',
    heading: 'Match the work to the schedule',
    detail: 'Look for the registered organisation, accreditation number, location and the relevant schedule. ISO 15189 concerns medical laboratories. ISO/IEC 17025 concerns testing and calibration laboratories. The standard named on a document tells you the framework used. The scope tells you which activities are included. Ask for clarification where the scope is flexible or the work was subcontracted.',
    checklist: 'Details to reconcile',
    points: ['The laboratory that performed the work and the organisation issuing the report.', 'The location and date of testing, especially if the service has since changed.', 'The examination, material and method as described in the applicable scope.', 'Any notes identifying activities outside scope or performed by another provider.'],
    example: 'A provider lists several locations. If the report identifies a different testing site from the one you checked, ask for the schedule or supporting scope record for the site that actually performed the work.',
    terms: ['ukas', 'iso-15189', 'iso-iec-17025'],
    sources: ['standards', 'regulator'],
  },
  {
    slug: 'toxicology-cpd-for-solicitors',
    group: 'learning',
    title: 'Planning toxicology CPD for solicitors',
    description: 'Choose a practical learning objective for a legal team and prepare for Dr Breidi’s CPD webinar on reading an expert witness report.',
    question: 'What should a legal team look for in toxicology CPD?',
    answer: 'Choose a task that participants should be able to perform afterwards. For a team reading expert reports, that could mean tracing an opinion to the laboratory findings and drafting one focused follow-up question.',
    heading: 'Match the training to the reader',
    detail: 'Dr Breidi’s CPD webinar on reading an expert witness report is aimed at family law solicitors, barristers and local authority teams. It covers key findings, scientific data and questions for the expert or laboratory. When enquiring, describe the experience of the group and the stage at which its members normally encounter a report.',
    checklist: 'Prepare a short training brief',
    points: ['Who will attend and what experience do they have with laboratory reports?', 'Which part of the report takes the team longest to interpret?', 'What should someone be able to explain to a colleague after the session?', 'How will the team check learning with a fictional or anonymised exercise?'],
    example: 'A team can set a concrete objective for a report-reading session. Each participant should be able to identify one measured finding, one assumption and one limitation in an example opinion.',
    terms: ['experts-duty', 'confirmatory-test'],
    sources: ['courses'],
  },
  {
    slug: 'questions-for-a-toxicology-expert',
    group: 'learning',
    title: 'Questions to ask a toxicology expert',
    description: 'A practical exercise for legal teams on turning a broad disagreement with a toxicology opinion into specific questions for the expert or laboratory.',
    question: 'How can legal teams frame useful questions about toxicology evidence?',
    answer: 'Quote the specific conclusion, identify the step you cannot follow and ask what evidence supports it. Keep requests for laboratory records separate from questions about the expert’s reasoning.',
    heading: 'A short exercise for a team meeting',
    detail: 'Give each reader the same fictional statement about a result. Ask one person to identify the observation, a second to explain the inference and a third to identify an assumption. Compare the questions they would send. A useful question makes clear which answer would change the team’s understanding of the evidence.',
    checklist: 'Four ways to focus a question',
    points: ['Evidence. Which entry in the laboratory table supports this part of the opinion?', 'Assumption. What date or account did you rely on when interpreting the result?', 'Alternative. What other explanation did you consider and why did you give it less weight?', 'Uncertainty. What would remain unresolved if the requested records were supplied?'],
    example: 'Take the statement “The results are consistent with the account.” A useful follow-up is “Would the same findings also be consistent with either of the other accounts described in the instructions?”',
    terms: ['experts-duty', 'single-joint-expert'],
    sources: ['courses', 'family'],
  },
];
