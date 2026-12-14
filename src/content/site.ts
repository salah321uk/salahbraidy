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
    where: 'Contact page, under the contact details',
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
    { label: 'Insights', href: '/insights/' },
    { label: 'Contact', href: '/contact/' },
  ],
  /** Extra links shown in the footer. */
  resources: [{ label: 'Glossary', href: '/glossary/' }],
  cta: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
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
    role: 'Expert Witness & Laboratory Consultant',
    description: 'Expert reports on drug and alcohol evidence for UK courts, laboratory quality consultancy and training for legal teams.',
    primaryCta: { label: 'Discuss a case', href: '/contact/?service=expert-witness' },
    secondaryCta: { label: 'Explore services', href: '#services' },
    note: 'Based in Bath, working across the UK and internationally',
  },
  trustLabel: 'Experience at a glance',
  trust: [
    { icon: 'award', title: '15+ years', text: 'in forensic and analytical science' },
    { icon: 'file-check', title: 'Thousands', text: 'of toxicology cases investigated and reported' },
    { icon: 'landmark', title: 'UK courts', text: 'High Court, Magistrates’ Courts and Family Courts' },
    { icon: 'flask', title: 'FRSC', text: 'Fellow of the Royal Society of Chemistry' },
  ],
  servicesIntro: {
    title: 'Areas of expertise',
  },
  caseAreas: 'Expert witness case areas',
  profileLink: 'Read the full profile',
  insightsLink: 'All insights',
  why: {
    eyebrow: 'Why instruct Dr Breidi',
    title: 'Experience on both sides of the result',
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
    icon: 'scale',
    photo: 'expertWitness' as const,
    title: 'Expert Witness',
    href: '/expert-witness/',
    text: 'Independent toxicology reports and oral evidence in criminal, civil and family proceedings and tribunals.',
    cta: 'Reports and case areas',
  },
  {
    icon: 'microscope',
    photo: 'consultancy' as const,
    title: 'Laboratory Consultancy',
    href: '/consultancy/',
    text: 'Hands-on support for testing laboratories with accreditation, quality systems, methods and growth.',
    cta: 'Consultancy services',
  },
  {
    icon: 'graduation',
    photo: 'training' as const,
    title: 'Training & CPD',
    href: '/training/',
    text: 'CPD accredited training that helps legal teams read, question and use toxicology evidence.',
    cta: 'Courses and webinars',
  },
] as const;

/* ---------------------------------------------------------------------------
 * 7. EXPERT WITNESS PAGE
 * ------------------------------------------------------------------------- */

export const expertWitness = {
  hero: {
    eyebrow: 'Expert Witness Services',
    title: 'Toxicology expert witness for UK courts',
    text: 'Independent toxicology expert reports for criminal, civil and family proceedings and tribunals. Written for the court, based on the science and delivered on time.',
    cta: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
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
    title: 'Case areas',
    items: [
      { icon: 'baby', label: 'Family law and child custody', href: '/expert-witness/family-law-hair-strand-testing/' },
      { icon: 'gavel', label: 'Criminal forensic toxicology', href: '/expert-witness/criminal-toxicology/' },
      { icon: 'car', label: 'Drink and drug driving', href: '/expert-witness/drink-and-drug-driving/' },
      { icon: 'microscope', label: 'Post-mortem toxicology and cause of death', href: '/expert-witness/post-mortem-toxicology/' },
    ],
  },
  process: {
    title: 'How to instruct',
    intro: 'A simple process that fits around court timetables.',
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
    title: 'Fees and availability on request',
    text: 'Fees depend on the amount of material and the questions asked. You receive a written estimate before any work begins. Legal aid funded and privately funded instructions are both accepted.',
  },
  faqTitle: 'Common questions',
  cta: {
    title: 'Need a toxicology expert for a case?',
    text: 'Send a brief outline and your deadlines. You will receive a conflict check, a fee estimate and a timetable.',
    primary: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
    secondary: { label: 'Read the questions', href: '#faq' },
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
    eyebrow: 'Laboratory and Quality Consultancy',
    title: 'Support for toxicology laboratories, from accreditation to growth',
    text: 'Senior, hands-on help from a former Laboratory Director and Head of Toxicology. Prepare for ISO 15189 assessment, review point-of-care testing and plan new services.',
    cta: { label: 'Book a discovery call', href: '/contact/?service=consultancy' },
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
    text: 'Practical, CPD accredited training that helps solicitors, barristers and local authority teams read, question and use toxicology evidence with confidence.',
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
    text: 'Forensic toxicologist, expert witness and laboratory consultant.',
  },
  bio: [
    'Dr Salah Breidi is a forensic toxicologist and expert witness. He brings laboratory leadership, academic training and courtroom experience to every instruction. He has investigated and reported on thousands of toxicology cases and gives expert evidence at the UK High Court, Magistrates’ Courts and Family Courts.',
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
    authors: 'Breidi SE, Barker J, Petróczi A, Naughton DP',
    venue: 'Open Access Journal of Toxicology',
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
    authors: 'Breidi SE',
    venue: 'Journal of Analytical Methods in Chemistry, vol. 2012, Article ID 907893',
    year: '2012',
    type: 'Journal article',
    url: 'https://doi.org/10.1155/2012/907893',
  },
];

/**
 * Articles written for other websites (About page). Newest first.
 * Leave url '' when there is no direct link to the article.
 */
export const writing = {
  title: 'Articles for legal professionals',
  text: 'Dr Breidi has written or contributed to more than 30 articles on testing and evidence. A selection:',
  items: [
    { title: 'Reflections from the Jersey International Child Law Conference 2025', publisher: 'AttoLife', date: '2025-04-03', url: '' },
    { title: 'Cocaine: external contamination, inconclusive results and legal implications', publisher: 'AttoLife', date: '2025-02-27', url: '' },
    { title: 'The role of alcohol biomarkers', publisher: 'AttoLife', date: '2025-02-05', url: '' },
    { title: 'What is a forensic report and what it shows', publisher: 'AttoLife', date: '2025-01-24', url: '' },
    { title: 'No excuses: why hydroxycocaine rules out passive cocaine exposure', publisher: 'AttoLife', date: '2025-01-07', url: '' },
    { title: 'What is the CDT blood test?', publisher: 'AttoLife', date: '2024-12-20', url: '' },
    { title: 'Understanding cut-off levels in hair drug testing', publisher: 'AttoLife', date: '2024-12-19', url: '' },
    { title: 'Understanding the detection window for hair strand testing', publisher: 'AttoLife', date: '2024-10-23', url: '' },
    { title: 'How reliable are EtG and EtPa as markers of alcohol in legal cases?', publisher: 'AttoLife', date: '2024-09-27', url: '' },
    { title: 'Comparing drug testing methods: blood, nail and hair', publisher: 'AttoLife', date: '2024-06-07', url: '' },
    { title: 'What is a forensic report and how to get one', publisher: 'DNA Legal', date: '2021-02-04', url: '' },
    { title: 'How does cosmetic treatment impact hair alcohol and drugs tests', publisher: 'DNA Legal', date: '2021-01-08', url: '' },
    { title: 'CBD and drug testing: your questions answered', publisher: 'DNA Legal', date: '2020-08-18', url: '' },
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
    eyebrow: 'Contact',
    title: 'Contact Dr Breidi',
    text: 'Outline the help you need and any deadlines. Please leave out confidential case details.',
  },
  form: {
    messageHint: 'Give a brief outline of your enquiry and any deadlines.',
    serviceOptions: [
      { value: 'expert-witness', label: 'Expert Witness', hint: 'Include the type of proceedings, questions for the expert and timescales.' },
      { value: 'consultancy', label: 'Laboratory Consultancy', hint: 'Describe the laboratory, the support you need and any deadlines.' },
      { value: 'training', label: 'Training', hint: 'Outline the topic, audience, preferred format and possible dates.' },
      { value: 'other', label: 'Other' },
    ],
    confidentialityLabel: 'I will not include confidential case details in this form.',
    consentLabel: 'I agree to my details being used to reply to this enquiry, as set out in the',
    submitLabel: 'Send enquiry',
    successTitle: 'Thank you. Your enquiry has been sent.',
    successText: 'Dr Breidi will reply as soon as possible, usually the same working day.',
    errorText: 'Sorry, something went wrong and your message was not sent. Please try again or email directly:',
    demoNotice: 'This form is a demonstration. Please use email or phone for enquiries.',
    demoSubmitLabel: 'Check form',
    demoText: 'Form checked. No message was sent.',
  },
  panelTitle: 'Contact details',
  panelNote:
    'Please do not send confidential case papers by email or through this form. Secure transfer is arranged once you instruct.',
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
  title: 'Discuss your case with an independent toxicology expert',
  text: 'Send a brief outline and your deadlines. You will receive a prompt reply, a conflict check and clear next steps.',
  primary: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
  secondary: { label: 'Book a Consultation', href: '/contact/?service=consultancy' },
};
