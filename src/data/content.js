// ─────────────────────────────────────────────────────────────
// PERSONAL PORTFOLIO CONTENT
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Vincent Toluwani",

  roles: [
    "Frontend Developer",
    "Fullstack Developer",
  ],

  location: "Lagos, Nigeria",

  availability: "Available for work",

  email: "toluwanipromise2005@gmail.com",

  tagline:
    "I build responsive, user-friendly web applications with React, JavaScript, and modern frontend technologies.",

  resumeUrl: "/resume.pdf",

  social: [
    { label: "GitHub", url: "https://github.com/vincedacode" },
    { label: "LinkedIn", url: "https://linkedin.com/in/toluwanivincent" },
    { label: "Twitter / X", url: "https://x.com/vincedacodes" },
  ],
};

export const about = {
  heading: "A little about me",

  paragraphs: [
    "I'm a frontend developer with 1 year of hands-on software development experience, focused on building responsive, interactive, and user-friendly web applications. I enjoy turning ideas and designs into clean interfaces using React, JavaScript, HTML, and CSS.",

    "I've developed projects ranging from real-time task management applications to interactive web tools, working with technologies such as Firebase, REST APIs, and modern frontend frameworks. I'm continuously improving my skills by building practical projects and learning how to create better user experiences.",
  ],

  stats: [
    { label: "Years of Experience", value: "1+" },
    { label: "Frontend Projects", value: "5+" },
    { label: "Development Focus", value: "Frontend" },
  ],
};

export const projects = [

  {
  title: "ToolirX",
  year: "2026",
  description:
    "A developer utility platform providing practical tools for working with JSON, JWTs, regex, timestamps, and other common development tasks, with Firebase authentication and cloud-synced user data.",
  tags: ["React", "TypeScript", "Firebase", "Firestore", "Vite"],
  link: "https://toolir-x.vercel.app/",
  featured: true,
},

  {
  title: "Kanban Flow",
  year: "2026",
  description:
    "A real-time task management board with Google authentication, drag-and-drop workflows, and instant task synchronization across devices using Firebase Firestore.",
  tags: ["React", "Firebase", "Firestore", "JavaScript"],
  link: "https://kanban-flow-acua.vercel.app/",
  featured: true,
},

{
  title: "Palette Forge",
  year: "2026",
  description:
    "A client-side color palette generator with color harmony algorithms, WCAG contrast checking, color locking, inline editing, saved favorites, and CSS, Tailwind, and JSON exports.",
  tags: ["React", "JavaScript", "WCAG", "Color Theory", "LocalStorage"],
  link: "https://palette-forge-navy.vercel.app/",
  featured: true,
},

  {
    title: "Hospital Management System",
    year: "2026",
    description:
      "A React-based hospital management application designed to support patient, staff, and administrative workflows, with Firebase used for application data and backend services.",
    tags: ["React", "Firebase", "JavaScript"],
    link: "https://hospital-management-theta-eosin.vercel.app/",
    featured: true,
  },


{
  title: "Word Chain Game",
  year: "2025",
  description:
    "An interactive Java console game where players build word chains by entering words that start with the last letter of the previous word, with session saving/loading, undo functionality, duplicate prevention, and multiple word views.",
  tags: ["Java", "Java Collections", "CLI"],
  link: "https://github.com/Vincedacode/WordChain",
  featured: false,
}

  
];

export const skills = [
  {
    category: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },

  {
    category: "Backend & Databases",
    items: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "MongoDB",
      "MySQL",
      "Firebase",
    ],
  },

  {
    category: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "IntelliJ IDEA",
      "Postman",
      "Figma",
    ],
  },
];

export const contact = {
  heading: "Let's work together",

  body:
    "I'm open to frontend development opportunities, internships, and projects where I can build useful products, collaborate with a team, and continue growing as a developer.",

  ctaLabel: "Say hello",
};