export const EXPERIENCE = [
  {
    company: 'LINK Mobility',
    context: 'Oslo-listed CPaaS · ~700 employees · 18 countries · 50,000+ customers · 20bn+ messages sent/year. Also VP of UX (Group) since 2022, promoted one year after joining while keeping full PM ownership.',
    role: 'Product Manager — MyLINK Portal & Engage',
    period: '2021 – Present',
    note: undefined,
    highlights: [
      {
        subrole: '',
        items: [
          'Created MyLINK Portal from zero — vision, team and product — and launched it in 6 European markets, growing to 25,700+ users and 1,800+ monthly users (13x in two years) while bounce rate fell from 22% to under 10%.',
          'Built the product with a brand-new team of 15+ that had never built customer-facing UI products; still leading it 5 years on.',
          'Designed a soft migration strategy that sunset 10+ legacy products with 91–100% customer migration in Nordic markets.',
          "Designed self-service tools used by half of all users; in 2026, support cases for the portal's SMS API fell ~65% while usage grew 2.5x, and go-live support requests dropped ~85%.",
          'Led the global go-to-market of MyLINK Engage (2024–2025).',
          'VP of UX: led a UX team of 5 across Germany, Macedonia and Norway with only one departure in 5 years; created the UX Operating Model and the company-wide design system; founded an internal AI Learning Hub.',
          'Led an AI-first rebuild of the design system (delivered in half the expected time) and the beta launch of an AI message composer with an external AI partner.',
        ],
      },
    ],
  },
  {
    company: 'Alqua',
    context: 'MarTech & Big Data · Alqua Cloud (social media intelligence SaaS) + Alqua Digital (consulting) · clients incl. Mercedes-Benz, Santander, Danone, Unilever, AVIS, BBC',
    role: 'Co-Founder · Head of Product & COO',
    period: '2017 – 2021',
    note: undefined,
    highlights: [
      {
        subrole: '',
        items: [
          'Took Alqua Cloud from MVP to a scaled SaaS, launching 10+ products and growing from 5,000 to 7 million social media accounts tracked.',
          'Ran 300+ customer interviews that drove 80% customer retention.',
          'Raised 2M€+ (ENISA, ICO, private investors) and owned all financial decisions, reporting directly to the board.',
          'Grew the team from 2 to 40+ and led the company through 6 strategic pivots.',
        ],
      },
    ],
  },
]

export const ABOUT_SKILLS = [
  {
    area: 'Product',
    items: 'Discovery · Roadmapping · Prioritisation · OKRs · Go-to-Market · Pricing · P&L',
  },
  {
    area: 'UX & Research',
    items: 'User interviews · Usability testing · Prototyping · Design systems · Figma',
  },
  {
    area: 'AI',
    items: 'AI prototyping · Research synthesis · Requirements · Claude · Claude Code · Figma · Dovetail',
  },
  {
    area: 'Data & Tech',
    items: 'A/B testing · Cohort analysis · Google Analytics · Hotjar · Plausible · MySQL (functional) · APIs · CPaaS',
  },
  {
    area: 'Delivery',
    items: 'Jira · Confluence · Notion · Miro · Scrum · Kanban',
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
  { name: 'French',  level: 'Intermediate (DELF B1)' },
] as const

export const PERSONAL_FACTS = [
  { label: 'Location',      value: 'Tarifa, Spain',              detail: 'Open to full remote across Europe' },
  { label: 'Availability',  value: 'Open to hire',               detail: 'Senior PM · Lead PM' },
  { label: 'Academic',      value: 'MIM — ranked #3 in class',   detail: 'ESSEC Business School + Universidad Pontificia Comillas' },
  { label: 'International', value: 'Paris · Copenhagen · Oslo',  detail: 'Studied, exchanged and worked across Europe' },
  { label: 'Certification', value: 'Cambridge CPE',              detail: 'C2 English proficiency · Cambridge University Press' },
  { label: 'Career path',   value: 'Business → Founder → Product', detail: 'Business degree to co-founder to product manager at an Oslo-listed CPaaS' },
] as const
