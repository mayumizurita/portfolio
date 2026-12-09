// All portfolio content lives here. Both layouts read the same data,
// so Version A and Version B always show the same words and links.

const base = import.meta.env.BASE_URL;

export const person = {
  name: 'Mayumi Zurita',
  tagline: 'NJIT · Business & Information Systems · Class of 2029',
  intro: 'Business & Information Systems student at NJIT, building software for real business problems.',
  photo: null, // Add a photo later: put it in public/img/ and set `${base}img/mayumi.jpg`
  target: {
    role: 'Forward Deployed Engineer intern at Pace',
    task: 'work with customers to understand their operations',
    url: 'https://jobs.ashbyhq.com/withpace/24c69367-3dfe-428e-98e6-0a6bf94a00e1',
  },
};

export const links = {
  github: 'https://github.com/mayumizurita',
  linkedin: 'https://www.linkedin.com/in/mayumi-zurita-6a15633a8/',
  portfolioRepo: 'https://github.com/mayumizurita/portfolio',
  researchSite: 'https://mayumizurita.github.io/forward-deployed-engineer-research/',
  buildRecord: 'https://mayumizurita.github.io/forward-deployed-engineer-research/build.html',
  resumePdf: `${base}files/Mayumi-Zurita-Resume.pdf`,
};

export const projects = [
  {
    id: 'tshirt',
    title: 'Cotton Fold',
    subtitle: 'A T-shirt store for students',
    kind: 'Individual project',
    status: 'Finished',
    statusTone: 'done',
    summary: 'Pick a size, check the total and place a demo order that is still there after a reload.',
    image: { src: `${base}img/cottonfold-a.jpg`, alt: 'Cotton Fold store home page with a soft morning-light photo and the headline “Plain white, made for every day.”' },
    live: 'https://mayumizurita.github.io/is117brand_studio/',
    code: 'https://github.com/mayumizurita/is117brand_studio',
    tags: ['Designed and tested by me', 'Code helped by AI'],
    links: [
      { label: 'Live store', href: 'https://mayumizurita.github.io/is117brand_studio/' },
      { label: 'Code', href: 'https://github.com/mayumizurita/is117brand_studio' },
    ],
    moreLinks: [
      { label: 'Version B of the store', href: 'https://mayumizurita.github.io/is117brand_studio/version-b.html' },
      { label: 'Build A/B record', href: 'https://github.com/mayumizurita/is117brand_studio/blob/main/SPEC.md#build-ab' },
    ],
    sections: [
      { h: 'The customer', p: 'A student who washes the same few tees often and wants the right size without guessing.' },
      {
        h: 'Two versions',
        p: 'One page with a soft look, or three steps with a structured look. I launched the one-page version after a classmate found it warmer and easier.',
        gallery: [
          { src: `${base}img/cottonfold-a.jpg`, alt: 'Version A: soft one-page design.', caption: 'Version A · chosen' },
          { src: `${base}img/cottonfold-b.jpg`, alt: 'Version B: structured step-by-step design.', caption: 'Version B' },
        ],
      },
      { h: 'From competitors', p: 'UNIQLO, H&M and Hanes all show fit details next to the sizes, so Cotton Fold does too.' },
      {
        h: 'My part',
        me: ['Audience, brand, look and photos', 'Tested demo orders on the live site', 'Chose the launch version'],
        ai: ['Claude wrote most of the code and the automated tests from my decisions'],
      },
      {
        h: 'How I checked it',
        p: 'Demo order CF-20261207-YVG3 ($56.00) was still listed after a reload. 34 automated checks pass in both versions.',
        image: { src: `${base}img/cottonfold-reload.jpg`, alt: 'Order history after a reload, listing a demo order reference and total.' },
      },
      { h: 'What changed', p: 'After feedback, all sizes fit on one row and fit notes are always visible. Next: real garment measurements.' },
    ],
  },
  {
    id: 'fixwise',
    title: 'FixWise',
    subtitle: 'Car repair help for first-time owners',
    kind: 'Group project · team of 4',
    status: 'In progress',
    statusTone: 'progress',
    summary: 'Helps a new car owner decide whether to approve a repair quote.',
    image: { src: `${base}img/fixwise.jpg`, alt: 'FixWise research site: a sample $760 brake quote with each line explained and marked by urgency.' },
    live: null,
    code: 'https://github.com/mayumizurita/fixwise-car-repair-research',
    tags: ['Team project', 'My part: coming soon'],
    links: [
      { label: 'Current version (repository)', href: 'https://github.com/mayumizurita/fixwise-car-repair-research' },
    ],
    moreLinks: [],
    sections: [
      { h: 'The customer', p: 'A first-time car owner looking at a $780 brake quote: is it urgent, is it fair, what should they ask?' },
      { h: 'Where we are', p: 'Research is done. We compared RepairPal, YourMechanic and NHTSA Recalls. Next is building two versions.' },
      { h: 'My part', pending: 'Coming soon. I’m building my second version and will add what I built and a teammate’s change I checked.' },
    ],
  },
  {
    id: 'research',
    title: 'FDE career research',
    subtitle: 'What Forward Deployed Engineers do',
    kind: 'Individual research',
    status: 'Finished',
    statusTone: 'done',
    summary: 'Seven real job postings compared, plus the plan and build notes for this site.',
    image: { src: `${base}img/research.jpg`, alt: 'Forward Deployed Engineer research site home page.' },
    live: 'https://mayumizurita.github.io/forward-deployed-engineer-research/',
    code: 'https://github.com/mayumizurita/forward-deployed-engineer-research',
    tags: ['Researched by me', 'Organized with AI'],
    links: [
      { label: 'Research site', href: 'https://mayumizurita.github.io/forward-deployed-engineer-research/' },
      { label: 'Code', href: 'https://github.com/mayumizurita/forward-deployed-engineer-research' },
    ],
    moreLinks: [],
    sections: [],
  },
];

// Only tools and skills actually used in my work or listed on my résumé.
export const skills = {
  tools: ['GitHub', 'GitHub Pages', 'Claude', 'ChatGPT', 'Google Sheets', 'Instagram', 'TikTok'],
  strengths: ['Customer service', 'Content strategy', 'Social media analytics', 'Team collaboration'],
};

export const about = {
  paragraphs: [
    'I like learning how a business runs, then building something that makes the work easier.',
    'At House of K-Beauty I run social media and help customers on the sales floor, so I’m used to reading numbers and listening to people.',
  ],
  image: { src: `${base}img/white-tee.webp`, alt: 'A white T-shirt on a wooden hanger, an AI-generated concept image from my Cotton Fold store.', caption: 'From my Cotton Fold store (AI concept image)' },
};

export const resume = {
  education: [
    {
      org: 'New Jersey Institute of Technology (NJIT)',
      place: 'Newark, NJ',
      role: 'Bachelor of Science in Business & Information Systems',
      dates: 'Anticipated May 2029',
      bullets: [],
    },
  ],
  experience: [
    {
      org: 'House of K-Beauty',
      place: 'Elizabeth, NJ',
      role: 'Social Media Manager & Sales Associate',
      dates: 'May 2024–Present',
      bullets: [
        'Develop and execute content strategies across Instagram and TikTok to boost engagement and drive sales.',
        'Create, edit and schedule original photo and video content highlighting new Korean beauty products and in-store promotions.',
        'Design monthly content schedules to keep posting consistent and aligned with campaigns.',
        'Analyze social media metrics to optimize post timing, content style and audience targeting.',
        'Assist customers in-store by recommending products tailored to their skin types and concerns.',
        'Handle customer inquiries and resolve concerns promptly to ensure a positive shopping experience.',
      ],
    },
  ],
  extracurriculars: [
    {
      org: 'Day by Day Christian Ministries VBS',
      place: 'Bayonne, NJ',
      role: 'Camp Counselor',
      dates: 'August 2019–Present',
      bullets: [
        'Led and supervised youth, fostering leadership, communication and time management.',
        'Planned and coordinated group activities that balanced structure with daily goals.',
        'Troubleshot challenges quickly and adapted to changing situations while keeping a positive team environment.',
      ],
    },
    {
      org: 'Day by Day Christian Ministries Food Distribution',
      place: 'Bayonne, NJ',
      role: 'Volunteer',
      dates: 'July 2021–August 2024',
      bullets: [
        'Collaborated with volunteers to track inventory and optimize workflow.',
        'Communicated with volunteers and community members to ensure respectful service.',
        'Coordinated and managed the distribution workflow for smooth, organized operations.',
      ],
    },
  ],
  skills: [
    'Technical skills: data analytics, digital marketing, content strategy, Google Sheets',
    'Communication: team collaboration, customer service, leadership',
  ],
};
