/**
 * ============================================================================
 *  SITE CONTENT – the ONE file to edit for all text on the website
 * ============================================================================
 *
 *  How to edit:
 *   - Change any text between quotes ' ' and save. The site rebuilds itself.
 *   - Keep the quotes and commas. If text contains an apostrophe, either use
 *     a typographic one (’) or wrap the text in backticks ` `.
 *   - Lines marked  // DEMO – CONFIRM WITH CLIENT  are placeholders that must
 *     be checked with Dr Breidi before launch. Items with `demo: true` show a
 *     small "Demo" tag on the site while SHOW_DEMO_LABELS is true.
 *
 *  Insights articles live separately in src/content/insights/*.md
 *  Colours and fonts live in src/styles/global.css
 * ============================================================================
 */

/* ---------------------------------------------------------------------------
 * 1. GLOBAL SWITCHES
 * ------------------------------------------------------------------------- */

/** Show small "Demo" tags next to unconfirmed content. Set to false for launch. */
export const SHOW_DEMO_LABELS = true;

/** Optional, cookie-free analytics (Plausible). Off by default – no cookie banner needed. */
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
  surnameRef: 'Dr Breidi', // how he is referred to in running copy
  postNominals: 'PhD, FRSC, FIBMS, HCPC, ERT',
  initials: 'SB',
  jobTitle: 'Forensic Toxicology Expert & Laboratory Consultant',
  promise:
    'Independent expert evidence and scientific consultancy on drugs, alcohol and laboratory quality.',
  location: 'Bath, England',
  coverage: 'Working across the UK and internationally',
  /** Path inside /public. Leave empty ('') to show the "SB" monogram instead. */
  headshot: '', // DEMO – CONFIRM WITH CLIENT (add public/images/headshot.jpg then set 'images/headshot.jpg')
  headshotAlt: 'Portrait of Dr Salah Breidi',
  /** Path inside /public to the CV PDF. */
  cv: 'cv/salah-breidi-cv.pdf', // DEMO – CONFIRM WITH CLIENT (placeholder PDF)
  cvIsDemo: true,
};

export const contact = {
  email: 'contact@example.com', // DEMO – CONFIRM WITH CLIENT
  emailIsDemo: true,
  phone: '', // DEMO – CONFIRM WITH CLIENT (leave '' to hide)
  linkedin: 'https://www.linkedin.com/in/salah-eddine-breidi-expert-frsc-fibms-hcpc/',
  location: 'Bath, England – UK-wide and international',
  responseTime: 'Response within 1–2 working days', // DEMO – CONFIRM WITH CLIENT
  responseTimeIsDemo: true,
  /**
   * Formspree form ID – the part after /f/ in your Formspree endpoint,
   * e.g. 'xyzabcd'. While this is 'YOUR_FORM_ID' the form runs in demo mode
   * and nothing is sent.
   */
  formspreeId: 'YOUR_FORM_ID', // DEMO – CONFIRM WITH CLIENT
};

/** Credit shown in the footer. */
export const credit = { label: 'Website by Habib Asfahani', url: '' };

/* ---------------------------------------------------------------------------
 * 3. NAVIGATION
 * ------------------------------------------------------------------------- */

export const nav = {
  services: [
    {
      label: 'Expert Witness',
      href: '/expert-witness/',
      description: 'Toxicology reports and court evidence',
    },
    {
      label: 'Laboratory Consultancy',
      href: '/consultancy/',
      description: 'ISO 15189, quality and lab strategy',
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
  cta: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
};

/* ---------------------------------------------------------------------------
 * 4. SEO – page titles (≈50–60 chars) and descriptions (≈140–160 chars)
 * ------------------------------------------------------------------------- */

export const seo = {
  siteName: 'Dr Salah Breidi – Forensic Toxicology',
  titleSuffix: ' | Dr Salah Breidi',
  locale: 'en_GB',
  twitterHandle: '', // optional, e.g. '@handle'
  defaultImage: 'images/og-image.png',
  pages: {
    home: {
      title: 'Forensic Toxicology Expert Witness UK | Dr Salah Breidi',
      description:
        'Dr Salah Breidi is a UK forensic toxicology expert witness and laboratory consultant providing independent toxicology expert reports and ISO 15189 consultancy.',
    },
    expertWitness: {
      title: 'Toxicology Expert Witness & Expert Reports',
      description:
        'Independent toxicology expert reports for criminal, civil and family proceedings. Hair, blood and urine drug and alcohol testing interpretation for UK courts.',
    },
    consultancy: {
      title: 'Toxicology Laboratory Consultancy & ISO 15189',
      description:
        'Toxicology laboratory consultancy: ISO 15189 and ISO 22870 readiness, quality systems, method validation, chain of custody and laboratory scale-up.',
    },
    training: {
      title: 'Toxicology Training & CPD for Legal Teams',
      description:
        'CPD-accredited training for solicitors, barristers and local authorities on reading toxicology expert reports and drug, alcohol and DNA evidence.',
    },
    about: {
      title: 'About Dr Salah Breidi – Forensic Toxicologist',
      description:
        'Forensic toxicologist, expert witness and former laboratory director. PhD in Toxicology, FRSC, FIBMS, HCPC registered and European Registered Toxicologist.',
    },
    insights: {
      title: 'Insights on Forensic Toxicology',
      description:
        'Commentary on emerging drugs, roadside testing and toxicology evidence for legal professionals, written by forensic toxicologist Dr Salah Breidi.',
    },
    contact: {
      title: 'Contact & Instruct Dr Salah Breidi',
      description:
        'Instruct a forensic toxicology expert witness or enquire about laboratory consultancy and training. Based in Bath, working across the UK.',
    },
    privacy: {
      title: 'Privacy Policy',
      description:
        'How personal data submitted through this website is collected, used and stored under UK GDPR, and how to exercise your rights.',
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
    eyebrow: 'Forensic Toxicology · Expert Witness · Laboratory Quality',
    primaryCta: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
    secondaryCta: { label: 'Book a Consultation', href: '/contact/?service=consultancy' },
    note: 'Based in Bath. Instructed across the UK and internationally.',
  },
  trust: [
    { icon: 'landmark', text: 'Expert Witness at the UK High Court, Magistrates’ and Family Courts' },
    { icon: 'file-check', text: 'Thousands of toxicology cases investigated and reported' },
    { icon: 'flask', text: '15+ years in forensic and analytical science' },
    { icon: 'award', text: 'Fellow of the Royal Society of Chemistry' },
  ],
  servicesIntro: {
    eyebrow: 'How I can help',
    title: 'Scientific evidence you can rely on, from the laboratory to the courtroom',
    text: 'Three areas of practice, one standard: clear, impartial and well-reasoned scientific opinion delivered on time.',
  },
  why: {
    eyebrow: 'Why instruct Dr Breidi',
    title: 'Courtroom experience grounded in laboratory practice',
    text: 'Dr Breidi has led toxicology laboratories and given evidence on their results. That combination of perspectives shapes every report.',
    points: [
      {
        icon: 'scale',
        title: 'Court experience',
        text: 'Expert witness at the UK High Court, Magistrates’ Courts and Family Courts, with thousands of toxicology cases investigated and reported across criminal, civil and family proceedings.',
      },
      {
        icon: 'microscope',
        title: 'Laboratory leadership',
        text: 'Former Laboratory Director, Toxicology Director and General Manager of forensic services. He understands how results are produced, and where they can go wrong.',
      },
      {
        icon: 'graduation',
        title: 'Academic depth',
        text: 'PhD in Toxicology and nine years lecturing analytical and physical chemistry at Kingston University. Complex science, explained plainly.',
      },
      {
        icon: 'globe',
        title: 'International certification',
        text: 'Certified forensic scientist with Justice Rapid Response and the International Association of Forensic Sciences, supporting States, the UN and the International Criminal Court.',
      },
    ],
  },
  credentialsTitle: 'Qualifications & professional bodies',
  testimonialsIntro: {
    eyebrow: 'Feedback',
    title: 'What instructing professionals say',
  },
  insightsIntro: {
    eyebrow: 'Insights',
    title: 'Latest commentary',
    text: 'Short, practical notes on emerging drugs, testing and evidence.',
  },
};

/* ---------------------------------------------------------------------------
 * 6. SERVICE OVERVIEW CARDS (home page + footer)
 * ------------------------------------------------------------------------- */

export const services = [
  {
    icon: 'scale',
    title: 'Expert Witness',
    href: '/expert-witness/',
    text: 'Independent toxicology expert reports and oral evidence for criminal, civil and family proceedings and tribunals.',
    points: ['Drug and alcohol test interpretation', 'Review of third-party reports', 'Court attendance'],
    cta: 'Expert witness services',
  },
  {
    icon: 'flask',
    title: 'Laboratory Consultancy',
    href: '/consultancy/',
    text: 'Practical support for toxicology and testing laboratories on accreditation, quality systems, methods and growth.',
    points: ['ISO 15189 / ISO 22870 readiness', 'Method development and validation', 'Lab setup and scale-up'],
    cta: 'Laboratory consultancy',
  },
  {
    icon: 'presentation',
    title: 'Training & CPD',
    href: '/training/',
    text: 'CPD-accredited training that helps legal teams read, question and use toxicology evidence with confidence.',
    points: ['“How To Read An Expert Witness Report”', 'In-house sessions', 'Local authority teams'],
    cta: 'Training and CPD',
  },
];

/* ---------------------------------------------------------------------------
 * 7. EXPERT WITNESS PAGE
 * ------------------------------------------------------------------------- */

export const expertWitness = {
  hero: {
    eyebrow: 'Expert Witness Services',
    title: 'Forensic toxicology expert witness for UK courts',
    text: 'Clear, independent toxicology expert reports for criminal, civil and family proceedings and tribunals. Written for the court, reasoned from the science, and delivered to your deadline.',
    cta: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
  },
  audience: {
    title: 'Who instructs Dr Breidi',
    items: [
      { icon: 'briefcase', title: 'Solicitors', text: 'Family, criminal, civil and regulatory practitioners.' },
      { icon: 'gavel', title: 'Barristers', text: 'Counsel needing a clear view of the science before conference or trial.' },
      { icon: 'building', title: 'Local authorities', text: 'Children’s services and legal teams in care and child protection proceedings.' },
      { icon: 'landmark', title: 'Courts & tribunals', text: 'Single joint expert appointments and court-directed instructions.' },
    ],
  },
  services: {
    title: 'Services',
    intro: 'Each report sets out the evidence, the method and the reasoning so that the court can follow how every opinion was reached.',
    items: [
      {
        icon: 'file-text',
        title: 'Toxicology expert reports',
        text: 'Expert reports for criminal, civil and family proceedings and tribunals, prepared in line with the expert’s duty to the court.',
      },
      {
        icon: 'test-tubes',
        title: 'Drug and alcohol test interpretation',
        text: 'Interpretation of results from hair, blood, urine and nail testing, including what the findings can and cannot show.',
        demo: true, // DEMO – CONFIRM WITH CLIENT (sample types)
      },
      {
        icon: 'file-search',
        title: 'Review of third-party reports',
        text: 'Critical review of toxicology reports and laboratory data produced by others, including methods, cut-offs and conclusions.',
      },
      {
        icon: 'list-checks',
        title: 'Addendum reports & written questions',
        text: 'Addendum reports on new evidence and prompt, considered answers to written questions from the parties.',
      },
      {
        icon: 'landmark',
        title: 'Court attendance & oral evidence',
        text: 'Attendance at hearings in person or by video link, and participation in experts’ meetings.',
      },
    ],
  },
  caseAreas: {
    title: 'Case areas',
    demo: true, // DEMO – CONFIRM WITH CLIENT
    items: [
      { icon: 'baby', label: 'Family and child proceedings' },
      { icon: 'car', label: 'Drink and drug driving' },
      { icon: 'briefcase', label: 'Workplace testing disputes' },
      { icon: 'gavel', label: 'Criminal matters' },
      { icon: 'microscope', label: 'Post-mortem toxicology' },
    ],
  },
  process: {
    title: 'How to instruct',
    intro: 'A straightforward process, designed around court timetables.',
    steps: [
      {
        title: 'Enquiry',
        text: 'Send a short outline of the matter, the questions for the expert and any hearing dates. Please do not include confidential case details at this stage.',
      },
      {
        title: 'Conflict check and quote',
        text: 'A conflict check is completed and you receive a written fee estimate and a realistic timetable for the report.',
      },
      {
        title: 'Letter of instruction and bundle',
        text: 'Once agreed, send the letter of instruction, the relevant bundle and the laboratory documentation.',
      },
      {
        title: 'Report delivered',
        text: 'The report is delivered to the agreed deadline, typically within 2–4 weeks of receiving the full bundle.',
        demo: true, // DEMO – CONFIRM WITH CLIENT (turnaround)
      },
    ],
  },
  fees: {
    title: 'Fees and availability on request',
    text: 'Fees depend on the volume of material and the questions asked. A written estimate is provided before any work begins, and legal aid rates can be discussed.',
    demo: true, // DEMO – CONFIRM WITH CLIENT (legal aid wording)
  },
  faqTitle: 'Frequently asked questions',
  cta: {
    title: 'Need a toxicology expert for a case?',
    text: 'Send a brief outline and your deadlines. You will receive a conflict check, fee estimate and timetable.',
    primary: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
    secondary: { label: 'Read the FAQs', href: '#faq' },
  },
};

/** FAQs on the Expert Witness page (also output as FAQPage structured data). */
export const faqs = [
  {
    q: 'How do I instruct Dr Breidi?',
    a: 'Use the contact form or email with a short summary of the matter, the type of proceedings, the questions you need answered and any hearing dates. You will receive a conflict check, fee estimate and timetable before any work starts.',
  },
  {
    q: 'What documents are needed?',
    a: 'Usually a letter of instruction, the relevant court order or directions, the laboratory reports and, where available, the underlying data such as chain-of-custody forms, chromatograms and the laboratory’s cut-offs and accreditation details. A list tailored to your case can be provided.',
  },
  {
    q: 'How long does a report take?',
    a: 'Timescales depend on the size of the bundle and the questions asked. Standard reports are typically delivered within 2–4 weeks of receiving the full bundle, and urgent timetables can often be accommodated.',
    demo: true, // DEMO – CONFIRM WITH CLIENT
  },
  {
    q: 'Do you accept legal aid instructions?',
    a: 'Yes. Legal aid instructions are welcome, and a fee estimate suitable for prior authority applications can be provided on request.',
    demo: true, // DEMO – CONFIRM WITH CLIENT
  },
  {
    q: 'Can you attend court remotely?',
    a: 'Yes. Dr Breidi attends hearings in person or by video link, as directed by the court, and can take part in experts’ meetings remotely.',
    demo: true, // DEMO – CONFIRM WITH CLIENT
  },
  {
    q: 'How is confidentiality handled?',
    a: 'Case papers are treated as strictly confidential and used only for the purpose of the instruction. Please do not send case details through the website form; secure transfer arrangements are agreed once instructed.',
    demo: true, // DEMO – CONFIRM WITH CLIENT
  },
];

/* ---------------------------------------------------------------------------
 * 8. LABORATORY CONSULTANCY PAGE
 * ------------------------------------------------------------------------- */

export const consultancy = {
  hero: {
    eyebrow: 'Laboratory & Quality Consultancy',
    title: 'Toxicology laboratory consultancy, from accreditation to scale',
    text: 'Senior, hands-on support from a former Laboratory Director and Head of Toxicology. Build quality in, prepare for ISO 15189 and ISO 22870 assessment, and grow with confidence.',
    cta: { label: 'Book a discovery call', href: '/contact/?service=consultancy' },
  },
  audience: {
    title: 'Who it is for',
    items: [
      { icon: 'test-tubes', title: 'Toxicology & testing labs', text: 'Clinical, forensic and workplace laboratories improving quality or preparing for assessment.' },
      { icon: 'heart-pulse', title: 'Clinics', text: 'Clinics adding point-of-care or near-patient testing under ISO 22870.' },
      { icon: 'rocket', title: 'New entrants', text: 'Start-ups and organisations entering the drug, alcohol or DNA testing market.' },
      { icon: 'layers', title: 'Scaling organisations', text: 'Laboratories increasing capacity, adding sites or introducing new methods.' },
    ],
  },
  services: {
    title: 'Services',
    intro: 'Support is tailored to your laboratory, your risks and your timeline.',
    items: [
      {
        icon: 'shield-check',
        title: 'ISO 15189 / ISO 22870 readiness',
        text: 'Gap analysis, documentation review and practical preparation for accreditation assessment.',
      },
      {
        icon: 'clipboard-check',
        title: 'Quality management systems',
        text: 'Quality systems, competency frameworks and KPIs that staff actually use and assessors can follow.',
      },
      {
        icon: 'atom',
        title: 'Method development & validation',
        text: 'Development and validation of methods using LC-MS/MS, GC-MS, ICP, AAS, UV and FT-IR.',
      },
      {
        icon: 'route',
        title: 'Sample collection & chain of custody',
        text: 'Collection quality, sample preparation and extraction, and chain-of-custody processes that stand up to scrutiny.',
      },
      {
        icon: 'workflow',
        title: 'Lab setup, scale-up & strategy',
        text: 'Process design, screening and confirmatory workflows, results issuing and operational strategy for growth.',
      },
      {
        icon: 'users',
        title: 'Interim leadership',
        text: 'Interim Laboratory Director or Head of Toxicology support during transition or recruitment.',
        demo: true, // DEMO – CONFIRM WITH CLIENT
      },
    ],
  },
  expertise: {
    title: 'Technical expertise',
    groups: [
      { label: 'Analytical techniques', items: ['LC-MS/MS', 'GC-MS', 'AAS', 'ICP', 'UV', 'FT-IR'] },
      { label: 'Standards', items: ['ISO 15189', 'ISO 22870'] },
      {
        label: 'Laboratory leadership',
        items: [
          'Strategy',
          'Process design',
          'Quality assurance',
          'Competency',
          'KPIs',
          'Sample collection quality',
          'Sample preparation & extraction',
          'Screening & confirmatory testing',
          'Results issuing & interpretation',
        ],
      },
    ],
  },
  engagement: {
    title: 'How an engagement works',
    intro: 'A clear sequence, so you always know what comes next.',
    steps: [
      { title: 'Discovery call', text: 'A short, no-obligation call to understand your laboratory, goals and deadlines.' },
      { title: 'Assessment', text: 'Review of processes, documentation, data and people against the relevant standard.' },
      { title: 'Roadmap', text: 'A prioritised, costed plan with clear owners, milestones and quick wins.' },
      { title: 'Implementation support', text: 'Hands-on help to deliver the plan, train staff and prepare for assessment.' },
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
    eyebrow: 'Training & CPD',
    title: 'Toxicology training for legal professionals',
    text: 'Practical, CPD-accredited training that helps solicitors, barristers and local authority teams read, question and use toxicology evidence with confidence.',
    cta: { label: 'Enquire about training', href: '/contact/?service=training' },
  },
  webinar: {
    label: 'CPD-accredited webinar',
    title: 'How To Read An Expert Witness Report',
    audience: 'For family law solicitors, barristers and local authority teams.',
    text: 'Toxicology reports can be dense and technical. This session gives legal teams a structured way to find what matters, test the reasoning and make better use of expert evidence.',
    outcomesTitle: 'Learning outcomes',
    outcomes: [
      'Identify the key findings and red flags in an expert report',
      'Navigate complex scientific data with confidence',
      'Ask the right questions of the expert and the laboratory',
      'Strengthen cases through the effective use of expert evidence',
    ],
  },
  inHouse: {
    title: 'In-house training',
    text: 'Sessions for law firms, chambers and local authorities, tailored to the cases your team handles. Delivered online or in person.',
    demo: true, // DEMO – CONFIRM WITH CLIENT (topics)
    topics: [
      'Hair drug and alcohol testing: what results mean',
      'Alcohol biomarkers, including EtG, FAEE and PEth',
      'Blood and urine testing in criminal and driving cases',
      'DNA and relationship testing in family proceedings',
      'New psychoactive substances and emerging drugs',
      'Chain of custody and sample integrity',
    ],
  },
  academic: {
    title: 'An experienced teacher',
    text: 'Dr Breidi lectured in analytical and physical chemistry at Kingston University for nine years and holds a teaching qualification in UK Higher Education. He is used to explaining complex science to non-specialists, clearly and without jargon.',
    stats: [
      { value: '9 years', label: 'lecturing at Kingston University' },
      { value: 'CPD', label: 'accredited webinar for legal teams' },
      { value: 'UK HE', label: 'teaching qualification' },
    ],
  },
  cta: {
    title: 'Train your team on toxicology evidence',
    text: 'Tell us about your team, the cases you handle and your preferred format.',
    primary: { label: 'Enquire about training', href: '/contact/?service=training' },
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
    'Dr Salah Breidi is a forensic toxicologist and expert witness who brings laboratory leadership, academic rigour and courtroom experience to every instruction. He has investigated and reported on thousands of toxicology cases and gives expert evidence at the UK High Court, Magistrates’ Courts and Family Courts.',
    'His career spans the full life of a toxicology result. He has led laboratories as Laboratory Director, Toxicology Director and General Manager of forensic services, and has worked to ISO 15189 and ISO 22870. He now leads AttoLife, providing drug, alcohol and DNA testing for the legal sector, and reports as an expert with Experts Reports in Oxford.',
    'Alongside his forensic work, Dr Breidi spent nine years lecturing in analytical and physical chemistry at Kingston University, where he also completed his PhD in Toxicology.',
    'He is a Fellow of the Royal Society of Chemistry, a Fellow of the Institute of Biomedical Science, registered with the Health and Care Professions Council and a European Registered Toxicologist.',
  ],
  timelineTitle: 'Career',
  educationTitle: 'Education',
  credentialsTitle: 'Qualifications & memberships',
  international: {
    title: 'International work',
    text: 'In 2014 Dr Breidi was certified as a forensic scientist by Justice Rapid Response, together with the International Association of Forensic Sciences (IAFS). The certification supports deployment of forensic expertise to States, the United Nations and the International Criminal Court in the investigation of serious international crimes.',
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

/** Career history – newest first. */
export const career = [
  {
    role: 'Venture Lead & Director',
    org: 'AttoLife',
    period: '2024 – present',
    text: 'Drug, alcohol and DNA testing for the legal sector.',
  },
  {
    role: 'Forensic Toxicologist & Expert Witness',
    org: 'Experts Reports, Oxford',
    period: '2022 – present',
    text: 'Toxicology expert reports and evidence for the courts.',
  },
  {
    role: 'General Manager',
    org: 'Eurofins Forensic Services, London',
    period: '2023 – 2024',
    text: 'Leadership of forensic services operations.',
  },
  {
    role: 'Toxicology Director & Laboratory Director',
    org: 'Katalyst Laboratories',
    period: '2022 – 2023',
    text: 'Laboratory leadership under ISO 15189 and ISO 22870.',
  },
  {
    role: 'Head of Toxicology & Expert Witness',
    org: 'DNA Legal',
    period: '2017 – 2022',
    text: 'Led toxicology services and reported as expert witness.',
  },
  {
    role: 'Laboratory Director',
    org: 'DNA Workplace, Somerset',
    period: '2020 – 2022',
    text: 'Directed laboratory operations for workplace testing.',
  },
  {
    role: 'Forensic Toxicologist',
    org: 'DNA Worldwide Group',
    period: '2016 – 2018',
    text: 'Forensic toxicology analysis and reporting.',
  },
  {
    role: 'Lecturer in Analytical & Physical Chemistry',
    org: 'Kingston University',
    period: '2013 – 2022',
    text: 'Teaching analytical and physical chemistry.',
  },
  {
    role: 'Scientific Researcher',
    org: 'Kingston University',
    period: '2010 – 2016',
    text: 'Toxicology research.',
  },
  {
    role: 'Lab Supervisor & Lab Demonstrator',
    org: 'Kingston University',
    period: '2010 – 2015',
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
 * Credentials – shown as badges (home page row + About page grid).
 * `short` is the badge text; `name` and `text` explain the acronym.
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
    text: 'Registered with the UK statutory regulator of health and care professions.',
  },
  {
    short: 'ERT',
    name: 'European Registered Toxicologist (EUROTOX)',
    year: '',
    text: 'Registration through EUROTOX, the federation of European toxicology societies.',
  },
  {
    short: 'MIACFT',
    name: 'International Alliance of Clinical and Forensic Toxicologists',
    year: '2021',
    text: 'Member of an international alliance of clinical and forensic toxicologists.',
  },
  {
    short: 'JRR / IAFS',
    name: 'Justice Rapid Response & International Association of Forensic Sciences',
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
  { short: 'EUROTOX', name: 'Federation of European Toxicologists & European Societies of Toxicology' },
];

/* ---------------------------------------------------------------------------
 * 11. TESTIMONIALS – DEMO – CONFIRM WITH CLIENT
 *     Replace with real, approved quotes. Never use names without consent.
 * ------------------------------------------------------------------------- */

export const testimonials = [
  {
    quote:
      'The report was clear, balanced and arrived ahead of the hearing. Complex hair test results were explained in a way the whole court could follow.',
    role: 'Family Law Solicitor, London',
    demo: true, // DEMO – CONFIRM WITH CLIENT
  },
  {
    quote:
      'Measured and thorough under cross-examination. Dr Breidi was careful to stay within his expertise and explained the limits of the evidence plainly.',
    role: 'Barrister, Criminal Chambers',
    demo: true, // DEMO – CONFIRM WITH CLIENT
  },
  {
    quote:
      'His review of our quality system gave us a practical, prioritised plan. Our team understood exactly what needed to change before assessment.',
    role: 'Quality Manager, Testing Laboratory',
    demo: true, // DEMO – CONFIRM WITH CLIENT
  },
];

/* ---------------------------------------------------------------------------
 * 12. CONTACT PAGE
 * ------------------------------------------------------------------------- */

export const contactPage = {
  hero: {
    eyebrow: 'Contact',
    title: 'Instruct an expert or start a conversation',
    text: 'Send a brief outline and any deadlines. You will receive a reply, a conflict check where relevant and clear next steps.',
  },
  form: {
    serviceOptions: [
      { value: 'expert-witness', label: 'Expert Witness' },
      { value: 'consultancy', label: 'Laboratory Consultancy' },
      { value: 'training', label: 'Training' },
      { value: 'other', label: 'Other' },
    ],
    confidentialityLabel: 'I will not include confidential case details in this form.',
    consentLabel: 'I agree to my details being used to respond to this enquiry, as described in the',
    submitLabel: 'Send enquiry',
    successTitle: 'Thank you – your enquiry has been sent',
    successText: 'Dr Breidi will reply as soon as possible, usually within 1–2 working days.',
    errorText: 'Sorry, something went wrong and your message was not sent. Please try again or email directly.',
    demoText: 'Demo mode: the form is not yet connected, so this message was not sent.',
  },
  panelTitle: 'Contact details',
  panelNote:
    'Please do not send confidential case papers by email or through this form. Secure transfer is arranged once instructed.',
};

/* ---------------------------------------------------------------------------
 * 13. PRIVACY POLICY – DEMO – CONFIRM WITH CLIENT
 *     Have this reviewed before launch. Update `updated` when you change it.
 * ------------------------------------------------------------------------- */

export const privacy = {
  updated: '15 November 2026',
  demo: true, // DEMO – CONFIRM WITH CLIENT (controller details and wording)
  intro:
    'This policy explains how personal data submitted through this website is collected and used, in line with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.',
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
        'When you use the contact form, the following is collected: your name, organisation, email address, telephone number (optional), the service you are interested in, any deadline or hearing date you provide, and your message.',
        'Please do not include confidential case details or special category data (such as health information) in the form.',
        'This website does not use advertising or tracking cookies. If privacy-friendly analytics are enabled, they collect anonymous, aggregated usage data without cookies and without identifying you.',
      ],
    },
    {
      title: 'Why it is collected and the lawful basis',
      body: [
        'Your data is used only to respond to your enquiry, carry out conflict checks and, where you choose to proceed, to take steps towards an engagement.',
        'The lawful basis is legitimate interests in responding to professional enquiries and, where relevant, taking steps at your request before entering into a contract.',
      ],
    },
    {
      title: 'Who your data is shared with',
      body: [
        'Form submissions are processed by Formspree, a form-handling service, and delivered by email. Formspree may process data outside the UK, subject to appropriate safeguards.',
        'Your data is not sold or used for marketing, and is shared with no one else unless required by law.',
      ],
    },
    {
      title: 'How long it is kept',
      body: [
        'Enquiries that do not lead to an instruction are deleted within 12 months. Where an instruction follows, records are kept for as long as is necessary for professional, legal and regulatory purposes.',
      ],
    },
    {
      title: 'Your rights',
      body: [
        'You have the right to access, correct or erase your personal data, to restrict or object to its processing, and to data portability. To exercise any of these rights, please get in touch using the details below.',
        'You also have the right to complain to the Information Commissioner’s Office (ICO) at ico.org.uk, although we would appreciate the chance to address your concerns first.',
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

export const footer = {
  bio: 'Independent forensic toxicology expert witness and laboratory consultant, based in Bath and working across the UK and internationally.',
};

export const notFound = {
  title: 'This page could not be found',
  text: 'The page may have moved or the link may be incorrect. These pages may help:',
};

/** Default CTA band used at the bottom of the home page. */
export const finalCta = {
  title: 'Discuss your case with an independent toxicology expert',
  text: 'Send a brief outline and your deadlines. You will receive a prompt reply with a conflict check and clear next steps.',
  primary: { label: 'Instruct an Expert', href: '/contact/?service=expert-witness' },
  secondary: { label: 'Book a Consultation', href: '/contact/?service=consultancy' },
};
