export const EXPERIENCE = [
  {
    company: 'LINK Mobility',
    context: 'Oslo-listed CPaaS · ~700 employees · 18 countries · NOK 7bn revenue · 50,000+ customers · 20bn+ messages/year',
    role: 'VP of UX & Product Manager',
    period: '2021 – Present',
    note: 'Promoted to VP of UX in 2022 · one year after joining · whilst retaining full PM responsibilities',
    highlights: [
      {
        subrole: 'Group Product Manager — MyLINK Portal',
        items: [
          "Defined the long-term product vision through a founding Blueprint that unified strategy across 50+ legacy products — still the organisation's north star reference today.",
          'Launched MyLINK Portal in 6 European markets, growing to 25,700+ users and 1,800+ monthly users (13x in two years) while bounce rate fell from 22% to under 10%.',
          'Designed a soft migration strategy that sunset 10+ legacy products with 91–100% completion rates in Nordic markets.',
          'Defined go-to-market playbooks for each market, training sales, support and product teams across countries and time zones.',
          'Managed full roadmap prioritisation, sprint planning and stakeholder communication up to C-1 level.',
        ],
      },
      {
        subrole: 'VP of UX — Group',
        items: [
          'Built and scaled the UX team (up to 5 people across Macedonia, Germany and Norway); managed hiring, performance reviews and offsites.',
          'Designed and maintained the company-wide design system in Figma, adopted across multiple product teams.',
          'Created the UX Operating Model — defining how research, design, validation and delivery work together across PM, Tech and UX.',
          'Led UX research across SMS, WhatsApp, RCS, Email, Viber and Multichannel products; coached PMs on research methods.',
          'Founded and led an internal AI Learning Hub with structured curriculum across three tracks.',
          'Led the beta launch of an AI-assisted message composer feature in collaboration with an external AI partner.',
        ],
      },
    ],
  },
  {
    company: 'Alqua',
    context: 'MarTech & Big Data firm · Alqua Cloud (proprietary Social Media & intelligence SaaS) + Alqua Digital (consulting) · clients incl. Mercedes-Benz, Santander, Danone, Unilever, AVIS, BBC',
    role: 'Co-Founder & COO',
    period: '2017 – 2021',
    note: undefined,
    highlights: [
      {
        subrole: '',
        items: [
          'Defined and executed the product strategy for Alqua Cloud from MVP through multiple iterations over 4 years.',
          'Scaled the platform database from 5,000 to 7 million property listings, managing the full product, operations and commercial cycle.',
          'Conducted 300+ user interviews across 4 years; translated qualitative insights into iterations that drove 80% customer retention.',
          'Grew the company from 2 to 40+ direct employees across product, engineering, sales and customer success.',
          'Managed full P&L, cashflow and financial reporting across two business divisions.',
          'Raised 2M€+ in capital across multiple rounds including ENISA, ICO and private investors.',
          'Executed a full strategic pivot during COVID-19 — transitioning the tech team to consulting and redesigning the product for new market conditions.',
        ],
      },
    ],
  },
  {
    company: 'Sybilla',
    context: 'National Award of Fashion 2015 · Retail industry',
    role: 'Intern — Strategy & Product Launching',
    period: 'May – Sep 2015',
    note: undefined,
    highlights: [],
  },
]

export const ABOUT_SKILLS = [
  {
    area: 'Product',
    items: 'Roadmapping · Prioritisation · Sprint Planning · OKRs · QBRs · Go-to-Market · Stakeholder Management',
  },
  {
    area: 'UX & Research',
    items: 'User Interviews · Double Diamond · Figma · Prototyping · Usability Testing · Data Analytics',
  },
  {
    area: 'Tools',
    items: 'Jira · Confluence · Hotjar · Plausible · Google Analytics · Notion · Miro',
  },
  {
    area: 'Tech Literacy',
    items: 'HTML · CSS · MySQL · PHP (functional) · API concepts · CPaaS architecture',
  },
  {
    area: 'AI Tools',
    items: 'ChatGPT · Claude · Notion AI · AI-assisted research synthesis · AI for requirements, communication & team development',
  },
  {
    area: 'Business',
    items: 'P&L Management · Fundraising · Agile / Scrum / Kanban · Cross-cultural Team Leadership',
  },
]

export const EDUCATION = [
  {
    degree: 'Master in International Management (MIM)',
    school: 'ESSEC Business School + Universidad Pontificia de Comillas',
    period: '2016 – 2017',
    note: 'Ranked #3 in class · Pursued in English',
  },
  {
    degree: 'B.A., Business Administration (E-2)',
    school: 'Comillas — ICADE Business School',
    period: '2012 – 2016',
    note: 'Financial specialisation · Exchange semester at Copenhagen Business School (CBS), 2014',
  },
  {
    degree: 'Bilingual Education',
    school: 'Kensington School',
    period: '1999 – 2012',
    note: '',
  },
]

export const ABOUT_STATS = [
  { target: 25700, suffix: '+',     useLocale: true,  label: 'Portal users',              sub: 'across 6 European markets (MyLINK)'    },
  { target: 91,    suffix: '–100%', useLocale: false, label: 'Legacy customers migrated', sub: 'in Nordic markets'                     },
  { target: 80,    suffix: '%',     useLocale: false, label: 'Customer retention',        sub: 'at Alqua'                              },
  { target: 2,     suffix: 'M€+',   useLocale: false, label: 'Raised',                    sub: 'from ENISA, ICO and private investors' },
] as const

export const LANGUAGES = [
  { name: 'English', level: 'C2 · Cambridge CPE' },
  { name: 'Spanish', level: 'Native' },
  { name: 'French',  level: 'Professional' },
] as const

export const PERSONAL_FACTS = [
  { label: 'Location',      value: 'Madrid, Spain',              detail: 'Open to full remote across Europe' },
  { label: 'Availability',  value: 'Open to hire',               detail: 'Senior PM · Lead PM' },
  { label: 'Academic',      value: 'MIM — ranked #3 in class',   detail: 'ESSEC Business School + Universidad Pontificia Comillas' },
  { label: 'International', value: 'Paris · Copenhagen · Oslo',  detail: 'Studied, exchanged and worked across Europe' },
  { label: 'Certification', value: 'Cambridge CPE',              detail: 'C2 English proficiency · Cambridge University Press' },
  { label: 'Career path',   value: 'Finance → Startup → VP',     detail: 'Business degree to Co-Founder to VP at enterprise' },
] as const
