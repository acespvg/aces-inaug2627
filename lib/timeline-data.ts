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
    headline: "Foundation of ACES & Inaugural Department Events",
    description:
      "Establishment of the Association of Computer Engineering Students (ACES) at PVG's COET, Pune. The foundational committee was formed to organize inaugural department events, foster coding excellence, and build student community.",
    achievements: [
      "Inaugural ACES Committee Formed",
      "First Department Technical Events",
      "Foundational Student Community Building",
    ],
    tags: ["Foundation", "Genesis", "PVGCOET", "ACES"],
    photos: ["/timeline/2017-18.jpeg"],
    accentColor: "#06b6d4",
  },
  {
    id: 2,
    year: "2018–19",
    title: "Algorythm Evolved & Tech Sessions",
    headline: "Algorythm Evolved, Mystery Room & Hands-on Technical Sessions",
    description:
      "Evolution of the flagship event 'Algorythm' into a major technical contest, alongside engaging challenges like Mystery Room and comprehensive hands-on technical sessions for students.",
    achievements: [
      "Evolution of Flagship Algorythm Contest",
      "Mystery Room Problem-Solving Event",
      "Hands-on Technical Learning Sessions",
    ],
    tags: ["Algorythm", "MysteryRoom", "TechSessions", "ProblemSolving"],
    photos: ["/timeline/2018-19.jpeg"],
    accentColor: "#8b5cf6",
  },
  {
    id: 3,
    year: "2019–20",
    title: "Website Prep & Dev Bootcamps",
    headline: "Website Preparation, Android Studio & Web Dev Sessions",
    description:
      "Initiated official ACES website preparation alongside intensive Android Studio application development workshops and Full-Stack Web Development training bootcamps.",
    achievements: [
      "ACES Official Website Preparation",
      "Hands-on Android Studio Workshops",
      "Web Development Training Bootcamps",
    ],
    tags: ["WebsitePrep", "AndroidStudio", "WebDev", "AppDevelopment"],
    photos: ["/timeline/2019-20.jpeg"],
    accentColor: "#ec4899",
  },
  {
    id: 4,
    year: "2020–21",
    title: "Genesis & Website Launch, Code Mode",
    headline: "Genesis & Official Website Launched, Code Mode Started",
    description:
      "Grand launch of the official ACES website, inception of the flagship event 'Genesis', and the kickoff of 'Code Mode' competitive programming initiative.",
    achievements: [
      "Official ACES Website Launched",
      "Inception of Flagship Genesis Event",
      "Code Mode Competitive Coding Initiative Started",
    ],
    tags: ["WebsiteLaunch", "Genesis", "CodeMode", "CompetitiveCoding"],
    photos: ["/timeline/2020-21.png"],
    accentColor: "#3b82f6",
  },
  {
    id: 5,
    year: "2021–22",
    title: "ACE THE TECH Magazine Launch",
    headline: "ACE THE TECH Magazine Launch, Algorythm & Genesis",
    description:
      "Grand launch of the flagship annual technical magazine 'ACE THE TECH' celebrating research & innovations, accompanied by successful editions of Algorythm and Genesis.",
    achievements: [
      "Launch of Flagship 'ACE THE TECH' Magazine",
      "High-Impact Algorythm Technical Arena",
      "Genesis Technical Competitions",
    ],
    tags: ["AceTheTech", "MagazineLaunch", "Algorythm", "Genesis"],
    photos: ["/timeline/2021-22.jpeg"],
    accentColor: "#10b981",
  },
  {
    id: 6,
    year: "2022–23",
    title: "National Project Competition",
    headline: "National Project Competition, Inter-College Algorythm & Genesis",
    description:
      "Organized prestigious National Level Project Competition, Inter-College Algorythm coding contests, and the grand restart of the flagship Genesis symposium.",
    achievements: [
      "National Level Project Competition",
      "Inter-College Algorythm Battles",
      "Genesis Grand Restart",
    ],
    tags: ["NationalProjectComp", "InterCollege", "Algorythm", "Genesis"],
    photos: ["/timeline/2022-23.jpeg"],
    accentColor: "#f59e0b",
  },
  {
    id: 7,
    year: "2023–24",
    title: "3-Day Algorythm with new events, DSA Series",
    headline: "DSA Series, Website Maintenance, Code Mode & 3-Day Algorythm",
    description:
      "Conducted dedicated DSA series, comprehensive website maintenance & platform upgrades, Code Mode sprints, Genesis, and a massive 3-Day Algorythm mega event.",
    achievements: [
      "3-Day Algorythm Mega Event Extravaganza",
      "Comprehensive DSA Masterclass Series",
      "Website Maintenance & Platform Upgrades",
      "Code Mode & Genesis Event Tracks",
      "Ganpati Decoration"
    ],
    tags: ["Algorythm3Day", "DSASeries", "CodeMode", "Genesis"],
    photos: ["/timeline/2023-24.jpeg"],
    accentColor: "#ef4444",
  },
  {
    id: 8,
    year: "2024–25",
    title: "Grand Hackathon & Legacy Flagship",
    headline: "Grand Hackathon & Full Suite of Legacy Events",
    description:
      "Organized a grand inter-college Hackathon bringing together top developer teams, alongside successfully hosting the full suite of legacy ACES flagship competitions.",
    achievements: [
      "Grand 24-Hour Inter-College Hackathon",
      "Full Suite of Legacy Flagship Events",
      "Multi-Track Innovation & Coding Contests",
    ],
    tags: ["Hackathon", "LegacyEvents", "Innovation", "OvernightCode"],
    photos: ["/timeline/2024-25.jpeg"],
    accentColor: "#a855f7",
  },
  {
    id: 9,
    year: "2025–26",
    title: "Udbhav, Blood Donation & Club Hackathons",
    headline: "Udbhav Photo Contest, Blood Donation & Inter-Club Hackathons",
    description:
      "Celebrated creative arts with the Udbhav Photography Competition, led social impact initiatives with Blood Donation drives, and collaborated with premier campus clubs for collaborative hackathons.",
    achievements: [
      "Udbhav Photography Competition",
      "ACES Community Blood Donation Drive",
      "Collaborative Inter-Club Mega Hackathon",
    ],
    tags: ["Udbhav", "BloodDonation", "InterClubHackathon", "CommunityImpact"],
    photos: ["/timeline/2025-26.jpeg"],
    accentColor: "#f59e0b",
  },
];
