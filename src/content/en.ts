import type { SiteContent } from './types';

// Facts come from SOCODAM's own presentation and approved page copy.
// See "Facts and sources" in the README before changing a figure or a name.
export const en: SiteContent = {
  lang: 'en',
  meta: {
    title: 'SOCODAM | 40 Years of Customs Expertise in the DRC',
    description:
      'SOCODAM has handled customs clearance, bonded warehousing and customs consultancy in the Democratic Republic of Congo since 1986.',
    ogAlt: 'The SOCODAM operations team in red shirts on a container handler',
  },
  skip: 'Skip to content',
  header: { contact: 'Contact', call: 'Call SOCODAM', track: 'Track My File', home: 'SOCODAM, back to top' },
  hero: {
    headline: ['40 Years of Customs', 'Expertise in the Democratic', 'Republic of Congo.'],
    text: 'We support companies, institutions and organisations with their customs operations and import projects across the Democratic Republic of Congo.',
    discover: 'Discover SOCODAM',
    track: 'Track My File',
    photoAlt: 'Six members of the SOCODAM operations team in red shirts and caps, standing on a container handler',
  },
  proof: {
    items: [
      { value: '40', label: 'years of customs practice' },
      { value: '18', label: 'locations across the DRC' },
      { value: '6', label: 'operating areas' },
    ],
    credentials: 'Approved by the DGDA. Member of FIATA, FEC, ACCAD, ALNA and CBL-ACP.',
  },
  story: {
    headline: ['It Started in Kinshasa,', 'in 1986.'],
    text: 'Founded by Jean-Paul Dambana Rodall as a trading company. Authorised in 1998 by the Ministry of Finance to operate public bonded warehouses. Still in Kinshasa, still in customs.',
    then: {
      year: '1986',
      text: 'A trading company opens in Kinshasa.',
      caption: 'From the SOCODAM archive',
      photoAlt: 'Black and white archive photo of two colleagues working at a computer in an office',
    },
    now: {
      year: '2026',
      text: 'Forty years on, tracking goes digital.',
      photoAlt: 'Thirteen SOCODAM employees in red shirts and caps, seated outdoors in front of a palm tree',
    },
  },
  services: {
    headline: ['Six things SOCODAM', 'is licensed to do.'],
    items: [
      { label: 'Customs Clearance', icon: 'stamp' },
      { label: 'Bonded Warehousing', icon: 'warehouse' },
      { label: 'Customs Consultancy', icon: 'scale' },
      { label: 'Customs Compliance', icon: 'shield-check' },
      { label: 'Import & Export', icon: 'globe' },
      { label: 'Major Projects', icon: 'construction' },
    ],
    photoAlt: 'A group of men standing in a warehouse in front of a SOCODAM banner',
  },
  industries: {
    title: 'Industries we serve',
    lines: [
      [
        { label: 'Mining', icon: 'pickaxe' },
        { label: 'Petroleum', icon: 'fuel' },
        { label: 'Aviation', icon: 'plane' },
        { label: 'Healthcare', icon: 'stethoscope' },
      ],
      [
        { label: 'Infrastructure', icon: 'construction' },
        { label: 'Government & Defence', icon: 'landmark' },
      ],
      [
        { label: 'Industrial Equipment', icon: 'factory' },
        { label: 'Telecommunications', icon: 'radio-tower' },
      ],
      [
        { label: 'Energy & Electricity', icon: 'zap' },
        { label: 'NGO & Humanitarian', icon: 'heart-handshake' },
      ],
      [
        { label: 'Engineering', icon: 'drafting-compass' },
        { label: 'Missionary Organisations', icon: 'church' },
      ],
    ],
  },
  companies: {
    headline: ['One movement.', 'Three companies.'],
    items: [
      {
        name: 'SOCODAM', logo: 'socodam', role: 'Customs and warehousing', theme: 'red',
        services: ['Customs clearance and transit', 'Bonded warehousing (E.P.C.)', 'Customs consultancy', 'Trade facilitation'],
      },
      {
        name: 'Capital Logistics', logo: 'capital', role: 'Transport and maritime', theme: 'black',
        services: ['Road transportation', 'Container transportation', 'Inland and project logistics', 'Maritime agency'],
      },
      {
        name: 'SODASSUR', logo: 'sodassur', role: 'Insurance', theme: 'bone',
        services: ['Cargo insurance', 'Reinsurance'],
      },
    ],
  },
  tracking: {
    headline: 'Where is your file?',
    inputLabel: 'File reference number',
    button: 'Track',
    sampleReference: 'SOC-2026-001245',
    sampleTitle: 'Sample file SOC-2026-001245',
    facts: [
      { label: 'Route', value: 'Matadi to Kinshasa' },
      { label: 'Client', value: 'Mining Operator SA' },
      { label: 'Assessment', value: 'Received' },
      { label: 'Payment', value: 'USD 18 420.00 due', due: true },
    ],
    steps: [
      { label: 'File opened', note: '18/08/2026', state: 'done' },
      { label: 'Declaration', note: '26/08/2026', state: 'done' },
      { label: 'Assessment', note: '26/08/2026', state: 'done' },
      { label: 'Payment', note: 'Due now', state: 'current' },
      { label: 'Customs control', note: 'Waiting', state: 'waiting' },
      { label: 'Release', note: 'Waiting', state: 'waiting' },
    ],
    states: { done: 'Completed', current: 'Current step', waiting: 'Not started' },
    disclaimer: 'Demonstration only. The reference, client and amount are sample data.',
    messages: {
      empty: 'Enter a file reference, for example SOC-2026-001245.',
      sample: 'This is a sample file. It shows how tracking will look once live tracking is connected.',
      unavailable: 'Live tracking is not connected yet, so we cannot look up this reference here.',
      email: 'Ask SOCODAM by email',
      emailSubject: 'Status of file',
    },
  },
  contact: {
    headline: ['Talk to SOCODAM before', 'the first shipment leaves.'],
    quote: 'Request a Quote',
    quoteSubject: 'Quote request',
    quoteBody: 'Hello SOCODAM,\n\nI would like a quote.\n\nGoods:\nOrigin:\nDestination in the DRC:\nExpected arrival:\n\nCompany:\nPhone:\n',
    phone: { label: '+243 828 182 480', href: 'tel:+243828182480' },
    email: 'info@socodam.cd',
    address: {
      label: '44–48 Avenue Tombalbaye, Kinshasa',
      href: 'https://www.google.com/maps/search/?api=1&query=44-48+Avenue+Tombalbaye%2C+Kinshasa',
    },
  },
  newsletter: {
    headline: ['Stay connected', 'with SOCODAM.'],
    text: 'Company updates, industry news and important announcements in your inbox.',
    label: 'Email address',
    placeholder: 'Email address',
    button: 'Subscribe',
    privacy: 'Used only for this newsletter. Unsubscribe at any time.',
    messages: {
      empty: 'Enter your email address.',
      invalid: 'Enter a full email address, for example name@company.com.',
      demo: 'Sign-up is not open yet, so your address was not saved or sent. To hear from us now, write to info@socodam.cd.',
    },
  },
  footer: {
    tagline: 'Customs, warehousing and consultancy since 1986.',
    navLabel: 'On this page',
    nav: [
      { label: 'Our story', href: '#story' },
      { label: 'Services', href: '#services' },
      { label: 'Industries', href: '#industries' },
      { label: 'Companies', href: '#companies' },
      { label: 'Track My File', href: '#track' },
      { label: 'Contact', href: '#contact' },
    ],
    copyright: `© ${new Date().getFullYear()} SOCODAM SARL`,
    close: 'Close',
    notices: [
      {
        id: 'privacy', label: 'Privacy',
        paragraphs: [
          'This website sets no cookies and uses no analytics. What you type in the tracking and newsletter fields stays in your browser and is not saved or sent.',
          'The site is hosted by GitHub, which may record technical data such as your IP address to run and protect its service.',
          'If you write or call, SOCODAM receives what you choose to send. Questions: info@socodam.cd.',
        ],
      },
      {
        id: 'legal', label: 'Legal',
        paragraphs: [
          'This is a preview of the new SOCODAM website. File tracking and newsletter sign-up are demonstrations and are not connected to a live service.',
          'Customs, warehousing and consultancy are provided by SOCODAM. Transport and maritime services are provided by Capital Logistics, and insurance by SODASSUR.',
          'SOCODAM SARL, 44–48 Avenue Tombalbaye, Kinshasa, Democratic Republic of Congo.',
        ],
      },
    ],
  },
};
