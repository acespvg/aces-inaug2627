export interface TimelineStop {
  id: number;
  year: string;
  title: string;
  headline: string;
  description: string;
  achievements: string[];
  tags: string[];
  photos: string[];
  accentColor?: string;
}

export const OFFICIAL_WEBSITE_URL = "https://www.acespvgcoet.in/";

export const TIMELINE_STOPS: TimelineStop[] = [
  {
    id: 1,
    year: "2017–18",
    title: "Foundation of ACES",
    headline: "Foundation of ACES · Inaugural Inception",
    description:
      "Establishment of the Association of Computer Engineering Students (ACES) at PVG's COET, Pune. The inaugural committee was formed to foster coding culture, technical excellence, and peer-to-peer student mentorship.",
    achievements: [
      "Inaugural ACES Committee Formed",
      "First Intra-College Coding Contest",
      "Foundational Student Mentorship Circles",
    ],
    tags: ["Foundation", "Genesis", "PVGCOET", "StudentBody"],
    photos: ["/timeline/2017-18.jpeg"],
    accentColor: "#06b6d4",
  },
  {
    id: 2,
    year: "2018–19",
    title: "Technical Workshops & Bootcamps",
    headline: "Technical Workshops & Code Bootcamps",
    description:
      "Expansion into intensive hands-on technical workshops covering C++, Java, Data Structures, and Algorithm design. Industry experts and senior mentors conducted practical project building sessions.",
    achievements: [
      "Hands-on C++/Java Technical Workshops",
      "Annual Inter-Class Coding Competitions",
      "Distinguished Industry Guest Lecture Series",
    ],
    tags: ["Workshops", "Algorithms", "DSA", "CodeSprint"],
    photos: ["/timeline/2018-19.jpeg"],
    accentColor: "#8b5cf6",
  },
  {
    id: 3,
    year: "2019–20",
    title: "Annual Tech Magazine Launch",
    headline: "Annual Tech Magazine Launch & Innovation Drive",
    description:
      "Official launch of the flagship ACES Computer Engineering Magazine. A curated technical publication celebrating student research papers, cutting-edge software trends, and creative tech articles.",
    achievements: [
      "Inaugural Edition of ACES Tech Magazine",
      "Annual Student Project Exhibition",
      "Technical Paper Presentation Track",
    ],
    tags: ["TechMagazine", "Publications", "Research", "StudentShowcase"],
    photos: ["/timeline/2019-20.jpeg"],
    accentColor: "#ec4899",
  },
  {
    id: 4,
    year: "2020–21",
    title: "Digital Transformation & Virtual Summits",
    headline: "Digital Leap & Global Virtual Summits",
    description:
      "Seamlessly adapted to remote innovation during the global shift. ACES orchestrated nationwide online coding marathons, cloud computing webinars, and interactive tech talks with global tech leads.",
    achievements: [
      "100% Virtual Event Architecture",
      "Cloud Computing & DevOps Webinar Series",
      "Online Hack Challenges & Tech Quizzes",
    ],
    tags: ["VirtualSummits", "Cloud", "RemoteInnovation", "Webinars"],
    photos: ["/timeline/2020-21.png"],
    accentColor: "#3b82f6",
  },
  {
    id: 5,
    year: "2021–22",
    title: "Open Source Sprints & Dev Hubs",
    headline: "Open Source Sprints & Dev Communities",
    description:
      "Empowered students to build real-world software. Conducted Git/GitHub bootcamps, open-source contribution sprints, and established collaborative web development cohorts across batches.",
    achievements: [
      "Open Source Contribution Sprint",
      "Full-Stack Web Development Bootcamps",
      "Collaborative Student Dev Hubs",
    ],
    tags: ["OpenSource", "GitHub", "WebDev", "Collaboration"],
    photos: ["/timeline/2021-22.jpeg"],
    accentColor: "#10b981",
  },
  {
    id: 6,
    year: "2022–23",
    title: "Official ACES Website Launch",
    headline: "Official ACES Website Launch & Digital Platform",
    description:
      "Milestone launch of the official ACES web platform (acespvgcoet.in). The portal centralized event registrations, digital archives, student blogs, and alumni networking under a unified hub.",
    achievements: [
      "Launch of Official acespvgcoet.in Web Platform",
      "Integrated Digital Event Management System",
      "Alumni Connect & Student Portfolio Showcase",
    ],
    tags: ["WebsiteLaunch", "acespvgcoet.in", "DigitalPlatform", "WebPortal"],
    photos: ["/timeline/2022-23.jpeg"],
    accentColor: "#f59e0b",
  },
  {
    id: 7,
    year: "2023–24",
    title: "Flagship 24-Hour Hackathon",
    headline: "Flagship 24-Hour Hackathon & Innovation Expo",
    description:
      "Inaugural edition of the flagship 24-Hour Inter-College Hackathon at PVG's COET. Brought together 500+ student developers, mentors, and industry sponsors to build AI, IoT, and Web solutions overnight.",
    achievements: [
      "Flagship 24-Hour Hackathon Launched",
      "Over 500+ Developers & Mentors Participated",
      "Industry Sponsorships & Project Incubations",
    ],
    tags: ["Hackathon2024", "24HourSprint", "Innovation", "OvernightCode"],
    photos: ["/timeline/2023-24.jpeg"],
    accentColor: "#ef4444",
  },
  {
    id: 8,
    year: "2024–25",
    title: "National Tech Conclave & AI Summits",
    headline: "National Tech Conclave & Advanced AI Summits",
    description:
      "Scaling the annual tech fest into a multi-track conclave featuring Generative AI workshops, competitive coding leagues, cybersecurity CTFs, and high-impact corporate networking sessions.",
    achievements: [
      "Multi-Track National Hackathon Edition",
      "GenAI & LLM Hands-on Bootcamps",
      "Cybersecurity Capture-The-Flag (CTF) Arena",
    ],
    tags: ["NationalConclave", "GenAI", "CyberSecurity", "TechFest"],
    photos: ["/timeline/2024-25.jpeg"],
    accentColor: "#a855f7",
  },
  {
    id: 9,
    year: "2025–26",
    title: "Decade Milestone & Road to 2026–27",
    headline: "Decade Milestone & Road to 2026–27",
    description:
      "Reflecting on 9 transformative years of community, code, and leadership while preparing for the 10th anniversary milestone, next-gen student chapters, and unveiling the new emblem.",
    achievements: [
      "Decade Legacy Retrospective & Alumni Meet",
      "Next-Gen AI Research Cohorts",
      "Preparation for 2026–27 Grand Inauguration",
    ],
    tags: ["DecadeMilestone", "Legacy", "NextGen", "InaugurationReady"],
    photos: ["/timeline/2025-26.jpeg"],
    accentColor: "#f59e0b",
  },
];
