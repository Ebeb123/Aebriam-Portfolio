/* =====================================================================
   EDIT YOUR PORTFOLIO HERE
   Everything on the site (except your GitHub repos) comes from this file.
   - Lists: add/remove items between the [ ] brackets.
   - Images/files: put them in /public and use '/file-name.png',
     or use a built-in icon like 'builtin:python' (see icons.ts).
   - GitHub repos: see github.config.json (no need to touch this file).
   ===================================================================== */
import type { SiteContent } from './types';
import { profile1 } from '../assets';

export const siteContent: SiteContent = {
  profile: {
    name: 'Aebriam C. Lawas',
    shortName: 'Aebriam',
    navName: 'Aebriam Lawas',
    handle: 'aebriam.lawas',
    roles: ['BS Information Technology Student', 'UCLM Working Scholar', 'Mobile App Developer', 'Web Developer', 'Cybersecurity Enthusiast'],
    photo: profile1,
    resumeUrl: '/previews/resume.pdf',
    // Line under your name on the link preview (Messenger / Facebook / LinkedIn) and in Google.
    // {role} = the first item in "roles" above, so changing that role updates the preview too.
    previewTagline: '{role}. Mobile & web developer, growing in cybersecurity.',
  },
  about: {
    org: 'UCLM · Information Technology',
    fields: [
      { label: 'Role', value: 'IT Student' },
      { label: 'Focus', value: 'Mobile, Web & Cybersecurity' },
      { label: 'Base', value: 'Mandaue City, Cebu' },
      { label: 'Class', value: '2027' },
    ],
    status: 'Open to internships & OJT',
    terminalTitle: 'aebriam@portfolio: ~/about',
    cmdAbout: 'cat about.txt',
    paragraphs: [
      'Fourth-year BS Information Technology student at the University of Cebu Lapu-Lapu and Mandaue, growing my focus on cybersecurity.',
      'I build offline-first mobile and web apps with React Native, Expo, React and Laravel, work with SQLite and MySQL, and enjoy finding vulnerabilities and applying security best practices.',
    ],
    cmdHighlights: 'ls highlights/',
    highlights: [
      'UCLM working scholar 2024 – 2026 · Assigned at Robotics laboratory',
      'shipped 2 Android apps in 2026: Budgee & PACK - Q',
      '{certCount} certifications from {certIssuers}', // filled in live from Credly
      'capstone: IntervAI — AI mock interview system',
    ],
  },
  projects: [
    {
      slug: 'intervai',
      title: 'IntervAI',
      summary: 'AI interview coaching web app that scores your answer, your voice and your face separately and coaches you after every session — our capstone project at UCLM.',
      icon: 'builtin:intervai',
      technologies: ['React Native', 'Expo', 'Firebase', 'Groq', 'Face-API.js'],
      githubUrl: '',
      overview: [
        'IntervAI is our academic capstone project at the University of Cebu Lapu-Lapu and Mandaue. It helps job seekers, especially students and fresh graduates, practice interviews and get objective feedback on how they answer, not only what they say.',
        'The user picks a target job role, answers AI-generated questions out loud on camera, and gets three separate scores (answer, voice and facial) with personalized coaching tips, coaching videos and an improved model answer.',
      ],
      features: [
        { title: 'Job-Specific Questions', description: 'Generates interview questions for the chosen job role or a pasted job description through Groq.', icon: 'message' },
        { title: 'Speech & Voice Analysis', description: 'Live transcript through the browser\'s speech recognition; speaking pace, filler words and answer length are measured on the device.', icon: 'mic' },
        { title: 'Facial Expression & Framing', description: 'Face-API.js in the browser reads the main facial expression and head position from 68 facial landmarks.', icon: 'face' },
        { title: 'Scoring & Coaching', description: 'Answer, voice and facial scores, written coaching tips, coaching videos and an Answer Improvement Assistant.', icon: 'gauge' },
      ],
      highlights: [
        'Three separate scores: answer (relevance, clarity, completeness), voice (pace, fillers, length) and facial (composure, framing stability).',
        'Voice and face analysis run on the device; only the answer text and speech metrics go to Groq, without the user\'s name or email.',
        'Firebase authentication with email verification, plus an admin dashboard for sessions, reports and data export.',
        '502 automated unit tests and 42 integration tests on the real system, all passing.',
      ],
      preview: { liveUrl: 'https://interv-ai-eight.vercel.app/', video: '', images: [] },
      image: '/projects/intervai.jpg',
      caseStudy: {
        problem: 'Many applicants prepare for interviews through self-study, videos and advice from friends, none of which gives objective feedback, while professional coaching is costly or hard to reach. In our survey of 144 respondents, they agreed that the current way of preparing has these problems: they can\'t tell if their answers are clear, how fast they talk, how many filler words they use or how they look on camera.',
        solution: 'IntervAI is a web app that runs a realistic mock interview for a specific job role and measures three things separately: what you say, how you say it and how you come across on camera. It then tells you exactly what to improve and shows a better version of your answer.',
        howItWorks: [
          'The user chooses a target job role (or pastes a job description); Groq generates role-specific interview questions.',
          'Each question is answered out loud on camera; the browser\'s speech recognition shows a live transcript, waveform and answer timer.',
          'On the device, the app measures speaking pace, filler words per minute and answer length for the voice score, and Face-API.js samples the camera for facial expression and framing stability for the facial score.',
          'The answer text is sent to Groq, which rates relevance, clarity and completeness from 0 to 100 for the answer score.',
          'The results screen shows the three scores side by side with coaching tips for the weakest areas, coaching videos and an improved model answer on request.',
          'Sessions are saved in Firebase, so users can track their progress over time.',
        ],
        role: 'Project manager of a four-member capstone team. Planned the work and deadlines, coordinated the system and the manuscript, and led the team through panel revisions.',
        stack: ['React Native', 'Expo (web)', 'Firebase', 'Groq API', 'Face-API.js / TensorFlow.js', 'Web Speech API'],
        result: [
          'Survey respondents strongly agreed with the proposed features (weighted mean 4.47), with job-specific preparation rated highest (4.57).',
          'All 502 automated unit tests and 42 of 42 integration tests on the real system passed.',
          'Objective, repeatable feedback without needing a human coach.',
        ],
      },
    },
  ],
  experience: [
    {
      title: 'Robotics Working Scholar',
      company: 'University of Cebu Lapu-Lapu and Mandaue — Senior High School Department',
      location: 'Mandaue City, Cebu',
      period: '2024 - 2026',
      description: [
        'Assist in facilitating robotics instruction and hands-on laboratory activities for senior high school students.',
        'Manage the setup, testing, and troubleshooting of 87 robotics kits (29 Arduino, 29 Raspberry Pi, and 29 LEGO EV3) for student activities.',
      ],
    },
    {
      title: 'Project Manager — IntervAI',
      company: 'Team project · UCLM capstone',
      location: 'Mandaue City, Cebu',
      period: '2026 - 2027',
      description: [
        'Lead a four-member team building an AI mock-interview system that scores voice, facial expression and answer content.',
        'Plan tasks and deadlines, coordinate the system and manuscript work, and handle panel revisions.',
      ],
    },
    {
      title: 'Web Developer',
      company: 'Freelance / commissioned work',
      location: 'Cebu',
      period: 'Project-based',
      description: [
        'Built web systems for offices on Google Apps Script and Google Sheets: a records desk with PDF reports, a case-tracking board and a device reservation system.',
        'Delivered dashboards, staff sign-in, email reminders and exports with no server or hosting costs.',
        'Public demos use fictional data; real records stay private.',
      ],
    },
  ],
  education: [
    { school: 'University of Cebu Lapu-Lapu and Mandaue', program: 'BS Information Technology', period: '2023 - 2027', location: 'Mandaue City, Cebu' },
    { school: 'Asian College of Technology – Main Campus', program: 'Senior High School — STEM', period: '2020 - 2022', location: 'Cebu City' },
    { school: 'Don Gerardo Ll. Ouano Memorial National High School', program: 'TVL — Computer', period: '2014 - 2019', location: 'Mandaue City, Cebu' },
  ],
  skills: [
    { name: 'Java', icon: 'builtin:java', group: 'Languages' },
    { name: 'Python', icon: 'builtin:python', group: 'Languages' },
    { name: 'JavaScript', icon: 'builtin:javascript', group: 'Languages' },
    { name: 'PHP', icon: '', group: 'Languages' },
    { name: 'C#', icon: 'builtin:cs', group: 'Languages' },
    { name: 'C', icon: 'builtin:c', group: 'Languages' },
    { name: 'TypeScript', icon: 'builtin:typescript', group: 'Web technologies' },
    { name: 'HTML', icon: 'builtin:html', group: 'Web technologies' },
    { name: 'CSS', icon: 'builtin:css', group: 'Web technologies' },
    { name: 'Laravel', icon: 'builtin:laravel', group: 'Frameworks' },
    { name: 'React', icon: 'builtin:react', group: 'Frameworks' },
    { name: 'React Native', icon: 'builtin:react', group: 'Frameworks' },
    { name: 'Expo', icon: '', group: 'Frameworks' },
    { name: '.NET Framework', icon: 'builtin:dotnet', group: 'Frameworks' },
    { name: 'SQLite', icon: '', group: 'Databases' },
    { name: 'MySQL', icon: '', group: 'Databases' },
    { name: 'Git', icon: '', group: 'Tools & hardware' },
    { name: 'Arduino', icon: '', group: 'Tools & hardware' },
    { name: 'Raspberry Pi', icon: '', group: 'Tools & hardware' },
    { name: 'LEGO EV3', icon: '', group: 'Tools & hardware' },
    { name: 'Microsoft Office', icon: 'builtin:msoffice', group: 'Tools & hardware' },
  ],
  certifications: [
    { title: 'Cybersecurity Fundamentals', subtitle: 'IBM SkillsBuild', image: '/badges/ibm-cybersecurity-fundamentals.png', credentialUrl: 'https://www.credly.com/badges/846e08d6-bcb8-4eda-8693-1df6817c1c06/public_url' },
    { title: 'Getting Started with Cybersecurity', subtitle: 'IBM SkillsBuild', image: '/badges/ibm-getting-started-cybersecurity.png', credentialUrl: 'https://www.credly.com/badges/f2716644-e0b1-480c-b310-dc9b570eda7e/public_url' },
    { title: 'Governance, Risk, Compliance, and Data Privacy', subtitle: 'IBM SkillsBuild', image: '/badges/ibm-grc-data-privacy.png', credentialUrl: 'https://www.credly.com/badges/bd11f7d6-0b9b-4b69-ad51-37b5e5b3140d/public_url' },
    { title: 'Data Fundamentals', subtitle: 'IBM SkillsBuild', image: '/badges/ibm-data-fundamentals.png', credentialUrl: 'https://www.credly.com/badges/919f3d47-6a72-4563-b462-76a3b394fb7c/public_url' },
    { title: 'Introduction to Cybersecurity', subtitle: 'Cisco', image: '/badges/cisco-intro-cybersecurity.png', credentialUrl: 'https://www.credly.com/badges/f07493e2-a248-47eb-a652-df8ff9800183/public_url' },
  ],
  contact: {
    tagline: "Open to internships and OJT. Let's talk.",
    email: 'aebriamlawas@gmail.com',
    phone: '', // left empty on purpose: public pages get scraped for spam calls
    github: 'https://github.com/ebeb123',
    linkedin: '',
    facebook: 'https://www.facebook.com/ebeb1245/',
  },
};
