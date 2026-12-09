// All portfolio content lives here. Both layouts read the same data,
// so Version A and Version B always show the same words and links.

const base = import.meta.env.BASE_URL;

export const person = {
  name: 'Mayumi Zurita',
  headline: 'Business & Information Systems student at NJIT',
  study: 'Business & Information Systems, New Jersey Institute of Technology (NJIT) · Graduating 2029',
  intro:
    'I am a Business & Information Systems student at NJIT. I like learning how a business runs and building software that solves its problems, like the store and car-repair site in my projects. I’m looking for a summer internship where I work directly with customers, such as a Forward Deployed Engineer intern.',
  photo: null, // Add a photo later: put it in public/img/ and set `${base}img/mayumi.jpg`
  facts: [
    { label: 'Major', value: 'Business & Information Systems' },
    { label: 'School', value: 'NJIT · graduating 2029' },
    { label: 'Looking for', value: 'Summer internship working with customers' },
    { label: 'Strengths', value: 'Customer service, social media analytics, building web projects' },
  ],
  target: {
    role: 'Forward Deployed Engineer, Intern (Pace)',
    task: '“Work with customers to understand their operations and expand Pace into new use cases.”',
    effect:
      'Because of this task, every case study starts with the customer and their problem before it shows what I built.',
    url: 'https://jobs.ashbyhq.com/withpace/24c69367-3dfe-428e-98e6-0a6bf94a00e1',
  },
};

export const links = {
  github: 'https://github.com/mayumizurita',
  linkedin: 'https://www.linkedin.com/in/mayumi-zurita-6a15633a8/',
  portfolioRepo: 'https://github.com/mayumizurita/portfolio',
  researchSite: 'https://mayumizurita.github.io/forward-deployed-engineer-research/',
  researchRepo: 'https://github.com/mayumizurita/forward-deployed-engineer-research',
  buildRecord: 'https://mayumizurita.github.io/forward-deployed-engineer-research/build.html',
  resumePdf: `${base}files/Mayumi-Zurita-Resume.pdf`,
};

export const projects = [
  {
    id: 'tshirt',
    title: 'Cotton Fold: a T-shirt store for students',
    kind: 'Individual course project · IS117',
    status: 'Finished: Build A/B done, Improve stage next',
    statusTone: 'done',
    summary:
      'A two-version online store where a student picks a size, checks the total and places a demo order that is still there after a reload.',
    image: { src: `${base}img/cottonfold-a.jpg`, alt: 'Cotton Fold Version A home page with a soft morning-light photo and the headline “Plain white, made for every day.”' },
    links: [
      { label: 'Live store, Version A (chosen)', href: 'https://mayumizurita.github.io/is117brand_studio/' },
      { label: 'Live store, Version B', href: 'https://mayumizurita.github.io/is117brand_studio/version-b.html' },
      { label: 'Code: is117brand_studio repository', href: 'https://github.com/mayumizurita/is117brand_studio' },
      { label: 'Build A/B record', href: 'https://github.com/mayumizurita/is117brand_studio/blob/main/SPEC.md#build-ab' },
    ],
    sections: [
      {
        h: 'Problem',
        p: [
          'Customer: an everyday student who washes the same few tees often and wants to pick the right size without guessing.',
          'Task: choose a size and quantity, check the total, and place a demo order that is still listed after a reload.',
        ],
      },
      {
        h: 'Two options and my choice',
        p: [
          'Version A puts size, fit notes, quantity and checkout on one page with a soft pastel look. Version B splits the same task into three steps with a structured modernist look.',
          'I chose Version A. A classmate preferred its warmer design and having everything on one page, and I agreed.',
        ],
        gallery: [
          { src: `${base}img/cottonfold-a.jpg`, alt: 'Version A: soft one-page design with a morning-light photo.', caption: 'Version A: one page (chosen)' },
          { src: `${base}img/cottonfold-b.jpg`, alt: 'Version B: structured step-by-step design with a bold sans-serif headline.', caption: 'Version B: step by step' },
        ],
        p2: [
          'Design choice from competitors: UNIQLO, H&M and Hanes all put fit and fabric details near the size choice, so Cotton Fold shows fit and care notes right beside the sizes.',
        ],
      },
      {
        h: 'What I built and how AI helped',
        built: [
          'Chose the audience, the brand name, its gentle voice and the visual direction.',
          'Created the product photos with ChatGPT and picked the Unsplash photos.',
          'Decided on the size guide, bag panel and photo gallery, and chose the launch version.',
          'Placed demo orders on the published site and confirmed they were still there after a reload.',
        ],
        ai: [
          'Claude (an AI coding assistant) wrote most of the HTML, CSS and JavaScript from my decisions, plus the automated browser checks.',
          'AI drafted the research and plan write-ups; I reviewed each suggestion and kept or changed it.',
        ],
      },
      {
        h: 'How I checked it',
        p: [
          'Demo orders on the live site: Version A reference CF-20261207-YVG3 and Version B reference CF-20261207-QHBR, both $56.00, still listed after reloading.',
          '34 automated browser checks pass in both versions, including keyboard use, a 375 px phone width and an accessibility scan.',
        ],
        image: { src: `${base}img/cottonfold-reload.jpg`, alt: 'Cotton Fold order history after a reload, listing a demo order reference and its total.' },
      },
      {
        h: 'What changed after feedback',
        p: [
          'My classmate noticed that size XL sat alone on a second row, fit notes were hidden, and the photo pushed the buy buttons too far down. All five sizes now share one row, the fit and care panel is always visible, and the photos are shorter.',
          'Still to do: real garment measurements, the classmate’s recheck, and the Improve stage.',
        ],
      },
    ],
  },
  {
    id: 'fixwise',
    title: 'FixWise: car repair help for first-time owners',
    kind: 'Group course project · IS117 · team of 4',
    status: 'In progress: research done; my second version is still to come',
    statusTone: 'progress',
    summary:
      'A site to help a first-time car owner decide whether to approve a repair quote: is it urgent, is the price fair, and what to ask the shop.',
    image: { src: `${base}img/fixwise.jpg`, alt: 'FixWise research site: a sample $760 front-brake repair quote with each line explained and marked by urgency.' },
    links: [
      { label: 'Current version: shared fixwise-car-repair-research repository', href: 'https://github.com/mayumizurita/fixwise-car-repair-research' },
    ],
    sections: [
      {
        h: 'Problem',
        p: [
          'Customer: a first-time car owner deciding whether to approve a quote of about $780 for brakes.',
          'Our research compared RepairPal, YourMechanic and NHTSA Recalls (December 5, 2026). Each answers only part of the decision, and two earn money when you book a repair.',
        ],
      },
      {
        h: 'Two options',
        p: [
          'A guided quote checker (enter a quote, see each line explained, get questions to ask the shop) or a learn-first reference library. The team has not chosen yet.',
          'Planned: I will build a second version of the site; it is not finished yet.',
        ],
      },
      {
        h: 'My contribution',
        pending:
          'Pending: I will add what I personally built and a teammate’s change I checked when the group finishes. This page will be updated, not replaced.',
      },
      {
        h: 'How AI helped',
        p: ['AI was used to check five research claims against the original sources; four needed fixing. The team record lists what each person checked.'],
      },
      {
        h: 'What still needs work',
        p: ['Planned: finish my second version, test one complete customer workflow in both, then choose a version as a team.'],
      },
    ],
  },
  {
    id: 'research',
    title: 'Forward Deployed Engineer career research',
    kind: 'Individual research and process record',
    status: 'Finished: Research and Plan; updated with each stage',
    statusTone: 'done',
    summary:
      'Seven real job postings compared to understand what Forward Deployed Engineers do, plus the plan and build record for this portfolio.',
    image: { src: `${base}img/research.jpg`, alt: 'Forward Deployed Engineer research site home page with a table of questions and links.' },
    links: [
      { label: 'Research site', href: 'https://mayumizurita.github.io/forward-deployed-engineer-research/' },
      { label: 'Code: research repository', href: 'https://github.com/mayumizurita/forward-deployed-engineer-research' },
    ],
    sections: [],
  },
];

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

export const about = {
  paragraphs: [
    'I live in New Jersey and study Business & Information Systems at NJIT. I’m interested in the space where a business problem meets software: figuring out how people actually work, then building something that makes that work easier.',
    'At House of K-Beauty I manage social media and work the sales floor. I plan content, read engagement numbers to decide what to post next, and help customers find products that fit their needs. Volunteering at a food distribution taught me to keep a workflow organized when many people depend on it.',
    'In class I build websites with AI coding tools, check them against real tasks, and change them based on classmates’ feedback.',
  ],
  images: [
    { src: `${base}img/white-tee.webp`, alt: 'A white T-shirt on a wooden hanger, an AI-generated concept image for my Cotton Fold store.', caption: 'Product image I generated with ChatGPT for Cotton Fold (AI concept image)' },
  ],
};

export const aboutSite = {
  built: [
    'Chose the target role from my career research and the Pace task that shapes the site.',
    'Planned both layouts, the user stories and the checks on my research site.',
    'Chose the clear, professional look and which projects and evidence to show.',
  ],
  ai: [
    'Claude (an AI coding assistant) wrote the React code for both layouts from my plan and turned my résumé screenshot into text.',
    'I reviewed the wording and links; AI-written work is labeled here and in the build record.',
  ],
};
