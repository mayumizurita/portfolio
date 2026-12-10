// All portfolio content lives here. Both layouts read the same data,
// so Version A and Version B always show the same words and links.

const base = import.meta.env.BASE_URL;

export const person = {
  name: 'Mayumi Zurita',
  tagline: 'NJIT · Business & Information Systems · Class of 2029',
  intro: 'Business & Information Systems student at NJIT, building software for real business problems.',
  photo: `${base}img/mayumi.webp`,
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
      {
        h: 'Peer review',
        p: 'My classmate Jit reviewed the plan and tried buying the shirt in both versions, without help.',
        links: [
          { label: 'Issue #9: plan review (saved orders)', href: 'https://github.com/mayumizurita/is117brand_studio/issues/9' },
          { label: 'Issue #13: Version B review', href: 'https://github.com/mayumizurita/is117brand_studio/issues/13' },
          { label: 'Issue #14: both versions, prefers A', href: 'https://github.com/mayumizurita/is117brand_studio/issues/14' },
          { label: 'Issue #19: retry after my changes', href: 'https://github.com/mayumizurita/is117brand_studio/issues/19' },
        ],
      },
      {
        h: 'What changed',
        p: 'All five sizes now sit on one row and fit and care notes are always visible (PR #18). Clearing order history asks first, and a note says orders are saved only in this browser (PR #12). I launched Version A, the one Jit preferred. On the retry, Jit’s order CF-20261209-PTGY ($28.00) matched after a reload. Next: link the confirmation to the order history.',
        links: [
          { label: 'PR #18: sizes and fit notes', href: 'https://github.com/mayumizurita/is117brand_studio/pull/18' },
          { label: 'PR #12: confirm before clearing history', href: 'https://github.com/mayumizurita/is117brand_studio/pull/12' },
        ],
      },
    ],
  },
  {
    id: 'fixwise',
    title: 'FixWise',
    subtitle: 'Car repair help for first-time owners',
    kind: 'Group project',
    status: 'Finished',
    statusTone: 'done',
    summary: 'Helps a new car owner understand a repair quote, or what to ask a shop when there’s no quote yet.',
    image: { src: `${base}img/fixwise-home.jpg`, alt: 'FixWise home page: “Understand your car repair before you pay,” with a car drawing marked Brakes, Cooling, Won’t start, Warning light and Shaking.' },
    live: 'https://mayumizurita.github.io/fixwise-car-repair-research/',
    code: 'https://github.com/mayumizurita/fixwise-car-repair-research',
    tags: ['Team project', 'Designed and tested by me', 'Code helped by AI'],
    links: [
      { label: 'My FixWise site', href: 'https://mayumizurita.github.io/fixwise-car-repair-research/' },
      { label: 'Code', href: 'https://github.com/mayumizurita/fixwise-car-repair-research' },
    ],
    moreLinks: [
      { label: 'Version A: step by step', href: 'https://mayumizurita.github.io/fixwise-car-repair-research/version-a.html' },
      { label: 'Version B: one page', href: 'https://mayumizurita.github.io/fixwise-car-repair-research/version-b.html' },
      { label: 'Team product: AutoClarity', href: 'https://jit380.github.io/autoclarity/index.html' },
    ],
    sections: [
      { h: 'The customer', p: 'A first-time car owner deciding whether to approve a front-brake quote of about $780: is it urgent, is it fair, what should they ask?' },
      {
        h: 'Two versions',
        p: 'Start with a quote, or with what you noticed. Version A goes one step at a time; Version B puts everything on one page. Version A is my launch pick for now.',
        gallery: [
          { src: `${base}img/fixwise-a.jpg`, alt: 'Version A: a saved before-you-call checklist for grinding brakes, with a safety warning and questions for the mechanic.', caption: 'Version A · my pick' },
          { src: `${base}img/fixwise-b.jpg`, alt: 'Version B: one page with symptom buttons and a list of repairs to pick from.', caption: 'Version B' },
        ],
      },
      {
        h: 'My part',
        me: ['Built my own FixWise: home page plus both versions', 'Quote and no-quote paths, 15 repairs, saved checks, dark mode', 'Retested Jit’s fixes on AutoClarity and made 3 fixes Jit merged'],
        ai: ['Claude wrote most of the code from my decisions'],
      },
      {
        h: 'My contributions to AutoClarity',
        p: 'AutoClarity is Jit’s site and our team’s shared product. I retested Jit’s fixes and fixed three issues myself.',
        links: [
          { label: 'Ask before clearing the saved estimate (PR #15)', href: 'https://github.com/Jit380/autoclarity/pull/15' },
          { label: 'Keep keyboard focus after a failed load (PR #16)', href: 'https://github.com/Jit380/autoclarity/pull/16' },
          { label: 'Check the full ZIP code before showing shops (PR #17)', href: 'https://github.com/Jit380/autoclarity/pull/17' },
          { label: 'Retest: source dates (#2)', href: 'https://github.com/Jit380/autoclarity-research/issues/2' },
          { label: 'Retest: dashboard vs. guided on a phone (#4)', href: 'https://github.com/Jit380/autoclarity-research/issues/4' },
          { label: 'Retest: eight feature decisions (#5)', href: 'https://github.com/Jit380/autoclarity-research/issues/5' },
          { label: 'Plan review and retest (#11)', href: 'https://github.com/Jit380/autoclarity-research/issues/11' },
        ],
      },
      {
        h: 'Peer review',
        p: 'Jit explained my FixWise plan back to me and suggested making a published price range clearly different from a real quote. The team then compared both sites and picked AutoClarity.',
        links: [
          { label: 'Jit’s FixWise plan check (#2)', href: 'https://github.com/mayumizurita/fixwise-car-repair-research/issues/2' },
          { label: 'Group decision: final website selection (#20)', href: 'https://github.com/Jit380/autoclarity-research/issues/20' },
        ],
      },
      {
        h: 'What changed',
        p: 'After my retests, Jit’s fixes held up: the brake source note, quote fields on a phone, the braking handoff and the $164 saved summary. Then I fixed three AutoClarity issues, and Jit merged all three: ask before clearing a saved estimate, keep keyboard focus after a failed load, and check the full ZIP code.',
      },
      { h: 'Where we are', p: 'The team chose Jit’s AutoClarity as the shared product. It looked more complete, and its parts explorer works like my car picture but goes much deeper into what to select for your car. From FixWise, I’d keep the “No quote yet” path and the urgency tags for first-time owners. I retested Jit’s fixes to source dates, phone layout and the $164 demo estimate, and they held up. Our outside-student test is still open.' },
    ],
  },
  {
    id: 'portfolio',
    title: 'This portfolio',
    subtitle: 'A portfolio for a Forward Deployed Engineer internship',
    kind: 'Individual project',
    status: 'Finished',
    statusTone: 'done',
    summary: 'Shows a recruiter my projects, my part in each, my résumé and how to reach me.',
    image: { src: `${base}img/portfolio-b.jpg`, alt: 'This portfolio’s home page: my name, intro, target role, résumé button and photo.' },
    live: 'https://mayumizurita.github.io/portfolio/',
    code: 'https://github.com/mayumizurita/portfolio',
    tags: ['Designed and tested by me', 'Code helped by AI'],
    links: [
      { label: 'Live site', href: 'https://mayumizurita.github.io/portfolio/' },
      { label: 'Code', href: 'https://github.com/mayumizurita/portfolio' },
    ],
    moreLinks: [
      { label: 'Version A: one page', href: 'https://mayumizurita.github.io/portfolio/one-page.html' },
      { label: 'Build A/B record', href: 'https://mayumizurita.github.io/forward-deployed-engineer-research/build.html' },
      { label: 'Improve record', href: 'https://mayumizurita.github.io/forward-deployed-engineer-research/improve.html' },
    ],
    sections: [
      { h: 'The customer', p: 'A recruiter hiring a Forward Deployed Engineer intern at Pace, with a few minutes to see what I built, what was mine and how to reach me.' },
      { h: 'What I built and why', p: 'A React site with a home page and a page for each project. Pace wants interns who work with customers to understand their operations, so each case study starts with the customer, then what I built and how I checked it.' },
      { h: 'Two versions', p: 'Version A is one long page; Version B has a home page and separate pages. I chose B because separate pages keep each project organized and easy to explore, and the header gets a recruiter anywhere in one click.' },
      {
        h: 'My part',
        me: ['Target role, three words, layout, colors and photos', 'Wrote the intro and chose every change', 'Ran the classmate test and reviewed Jit’s portfolio in return'],
        ai: ['Claude wrote most of the code and the automated checks from my decisions'],
      },
      {
        h: 'Peer review',
        p: 'Jit did every task in both versions without help, but found my target role only in About and this site’s code only in the footer.',
        links: [
          { label: 'Issue #1: Jit’s review and retry', href: 'https://github.com/mayumizurita/portfolio/issues/1' },
          { label: 'My review of Jit’s portfolio', href: 'https://github.com/Jit380/is117005-portfolio-research/issues/12' },
        ],
      },
      {
        h: 'What changed',
        p: 'I moved my target role and a “This site’s code” link to the top of both versions. On the retry, Jit said the target role is “much clearer” and the code link is easier to find. All automated checks still pass on both versions.',
        links: [{ label: 'The change (commit 842c3df)', href: 'https://github.com/mayumizurita/portfolio/commit/842c3df' }],
      },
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
  image: { src: `${base}img/mayumi-kbeauty.webp`, alt: 'Mayumi Zurita at work, standing in front of the House of K-Beauty store.', caption: 'At House of K-Beauty, where I work' },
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
