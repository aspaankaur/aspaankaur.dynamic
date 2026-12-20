export const links = {
  linkedin: "https://www.linkedin.com/in/aspaankaur",
  github: "https://github.com/aspaankaur",
} as const;

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
] as const;

export const stats = [
  { value: "200+", label: "AWS Student Builder Group Meetup members built" },
  { value: "6+", label: "Hands-on cloud workshops & events hosted" },
  { value: "ISC2 CC", label: "Certified in Cybersecurity (2026)" },
  { value: "2+", label: "Full-stack projects shipped" },
] as const;

export type Project = {
  name: string;
  tag: string;
  description: string;
  highlights: string[];
  stack: string[];
  github?: string;
};

export const projects: Project[] = [
  {
    name: "AutomataQuest",
    tag: "Full-Stack EdTech Platform",
    description:
      "A gamified automata theory learning platform featuring interactive DFA, NFA, Regex, and PDA modules, sequential level locks, custom mascot characters, dark/light themes, and a Teacher Dashboard.",
    highlights: [
      "Interactive DFA, NFA, Regex & PDA modules",
      "Sequential level locks & mascot characters",
      "Teacher Dashboard with dark/light themes",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "@xyflow/react", "Node.js", "Express", "SQLite"],
    github: "https://github.com/aspaankaur/AutomataQuest",
  },
  {
    name: "KrishiSetu",
    tag: "Marketplace Prototype",
    description:
      'A farmer-first digital agricultural marketplace featuring APMC market-price references, explainable buyer matching, a "Save My Crop" emergency rescue workflow, and support for 9 Indian languages.',
    highlights: [
      "APMC market-price references",
      "Explainable buyer matching",
      '"Save My Crop" rescue workflow · 9 Indian languages',
    ],
    stack: ["React", "Vite", "Node.js", "Express", "SQLite (better-sqlite3)"],
  },
];

export const experience = [
  {
    role: "Former AWS Student Builder Group (SBG) Lead",
    org: "Gopalan College of Engineering and Management (GCEM)",
    badge: "Leadership",
    points: [
      "Built and grew the campus Meetup community to 200+ members.",
      "Hosted 6+ technical events including Serverless Simplified and DECODE AWS: Your Cloud Practitioner Roadmap (45+ attendees with a live Amazon DynamoDB lab).",
      "Participated in the AWS Student Brand Campus Leader (SBCL) program and earned the AWS Spark badge.",
    ],
  },
  {
    role: "E-Cell Member",
    org: "Department of CSE, GCEM",
    badge: "Community",
    points: [
      "Contributed to student entrepreneurship initiatives, event coordination, and branding.",
    ],
  },
] as const;

export const certifications = [
  {
    name: "ISC2 Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    date: "Dec 2026",
  },
  {
    name: "AWS Skill Builder coursework",
    issuer: "Amazon Web Services",
    date: "EC2 · S3 · DynamoDB",
  },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "HTML", "CSS", "JavaScript", "@xyflow/react"],
  },
  { title: "Backend & Data", items: ["Node.js", "Express", "SQLite (better-sqlite3)"] },
  {
    title: "Cloud & Security",
    items: ["AWS (EC2, S3, DynamoDB)", "Cybersecurity Fundamentals"],
  },
  { title: "Core CS", items: ["DSA", "DBMS", "Computer Networks", "Automata Theory"] },
  { title: "Tools", items: ["Git", "GitHub", "Canva"] },
] as const;

export const education = {
  degree: "B.E. in Computer Science & Engineering",
  school: "Gopalan College of Engineering and Management (VTU)",
  location: "Bengaluru, India",
} as const;
