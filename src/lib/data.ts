export type IconName =
  | "home"
  | "user"
  | "code"
  | "briefcase"
  | "folder"
  | "mail"
  | "phone"
  | "map-pin"
  | "clock"
  | "calendar"
  | "send"
  | "chevron-down"
  | "chevron-right"
  | "chevron-left"
  | "menu"
  | "x"
  | "download"
  | "external"
  | "github"
  | "grid"
  | "laptop"
  | "play"
  | "pause"
  | "server"
  | "plug"
  | "monitor"
  | "smartphone"
  | "android"
  | "zap"
  | "heart"
  | "message"
  | "image"
  | "stackoverflow";

export const person = {
  name: "Madhav Ojha",
  handle: "MadhavDrax",
  initials: "MO",
  title: "Junior Software Engineer",
  email: "madhavkeshav123@gmail.com",
  phone: "+91 6396708123",
  location: "Ghaziabad, India",
  linkedin: "https://www.linkedin.com/in/madhav-ojha-373926212/",
  github: "https://github.com/MadhavDrax",
  leetcode: "https://leetcode.com/MadhavOjha/",
  coreSkill: "Flutter",
} as const;

export type NavItem = {
  id: string;
  key:
    | "home"
    | "about"
    | "skills"
    | "experience"
    | "projects"
    | "contact";
  icon: IconName;
};

export const navItems: NavItem[] = [
  { id: "home", key: "home", icon: "home" },
  { id: "about", key: "about", icon: "user" },
  { id: "skills", key: "skills", icon: "code" },
  { id: "experience", key: "experience", icon: "briefcase" },
  { id: "projects", key: "projects", icon: "folder" },
  { id: "contact", key: "contact", icon: "mail" },
];

export const sectionIds = navItems.map((n) => n.id);

export type Role = { label: string; color: string };

export const heroRoles: Role[] = [
  { label: "Flutter", color: "#01579B" },
  { label: "Mobile", color: "#33A652" },
  { label: "Firebase", color: "#FFA000" },
  { label: "AI", color: "#A78BFA" },
  { label: "Cross-Platform", color: "#01579B" },
];

export type AboutCardData = {
  title: string;
  description: string;
  icon: IconName;
};

export const aboutCards: AboutCardData[] = [
  {
    title: "Cross-Platform Mobile",
    description:
      "Building responsive Android and iOS apps with Flutter, Dart and FlutterFlow.",
    icon: "smartphone",
  },
  {
    title: "Backend Integration",
    description:
      "Connecting apps with Firebase, REST APIs, Node.js and real-time services.",
    icon: "server",
  },
  {
    title: "API Integration",
    description:
      "Integrating secure APIs and OpenAI features while keeping data synchronized.",
    icon: "plug",
  },
  {
    title: "Production Delivery",
    description:
      "Testing, debugging and releasing apps to the Play Store and App Store.",
    icon: "monitor",
  },
  {
    title: "Reusable Engineering",
    description:
      "Creating reusable widgets and components for scalable, maintainable products.",
    icon: "code",
  },
];

export const aboutBio: string[] = [
  "I am Madhav Ojha, a Junior Software Engineer specializing in Flutter application development with nearly two years of hands-on experience building cross-platform products for Android and iOS.",
  "I develop responsive, reusable and maintainable interfaces using Flutter, Dart and FlutterFlow, with a focus on clean application structure, smooth interactions and consistent design across mobile and web platforms.",
  "My work covers the complete product lifecycle, including user experience implementation, state management, REST API integration, Firebase Authentication, Cloud Firestore, push notifications and real-time communication.",
  "I have contributed to production platforms for venue and bottle management, property maintenance, cleaning services and Punjabi digital content, working across customer, contractor, administrator and staff experiences.",
  "I also integrate AI-powered capabilities such as dynamic pricing, media verification, image processing and intelligent workflows, using OpenAI-compatible services and structured backend APIs.",
  "Beyond development, I test features, diagnose production issues, optimize performance, inspect API responses and support Play Store and App Store release processes while collaborating with designers, backend developers and product stakeholders.",
];

export type Skill = {
  name: string;
  asset: string;
  tint?: string;
};

export const skills: Skill[] = [
  { name: "Flutter", asset: "./assets/skills/flutter.svg" },
  { name: "Dart", asset: "./assets/skills/dart.svg" },
  { name: "FlutterFlow", asset: "./assets/skills/flutterflow.webp" },
  { name: "Firebase", asset: "./assets/skills/firebase.svg" },
  { name: "REST APIs", asset: "./assets/skills/api.svg" },
  { name: "Node.js", asset: "./assets/skills/nodejs.svg" },
  { name: "MongoDB", asset: "./assets/skills/mongodb.svg" },
  { name: "Git", asset: "./assets/skills/git.svg" },
  { name: "GitHub", asset: "./assets/skills/github.svg", tint: "#E6EDF3" },
  { name: "Android", asset: "./assets/skills/android.svg" },
  { name: "VS Code", asset: "./assets/skills/vscode.svg" },
  { name: "OpenAI API", asset: "./assets/socials/openai.svg", tint: "#A78BFA" },
  { name: "Postman", asset: "./assets/skills/postman.svg" },
  { name: "Codex", asset: "./assets/socials/openai.svg", tint: "#F5F5F5" },
  { name: "Claude", asset: "./assets/skills/claude.webp" },
  { name: "ChatGPT", asset: "./assets/socials/openai.svg", tint: "#74AA9C" },
  { name: "Antigravity", asset: "./assets/skills/antigravity.png" },
  { name: "Cursor", asset: "./assets/skills/cursor.svg", tint: "#F5F5F5" },
  { name: "OpenCode", asset: "./assets/skills/opencode.svg", tint: "#F5F5F5" },
];

export type ExperienceData = {
  role: string;
  company: string;
  type: string;
  period: string;
  duration: string;
  location: string;
  bullets: string[];
};

export const experiences: ExperienceData[] = [
  {
    role: "Junior Software Engineer (Flutter)",
    company: "Trynocode",
    type: "Full-Time",
    period: "Nov 2024 - Present",
    duration: "1 year 2 months",
    location: "India",
    bullets: [
      "Build and maintain Flutter and FlutterFlow applications for Android and iOS.",
      "Extend applications with custom widgets, actions and reusable Dart functions.",
      "Integrate REST APIs, Firebase, Node.js backends, real-time communication and push notifications.",
      "Integrate OpenAI APIs into production apps and optimize app performance.",
      "Handle testing, bug fixing and releases to the Play Store and App Store.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Accept Studio",
    type: "Internship",
    period: "Jun 2024 - Aug 2024",
    duration: "3 months",
    location: "India",
    bullets: [
      "Developed responsive frontend interfaces for the 2047 Tiranga Mudra project.",
      "Used HTML, CSS, JavaScript and Bootstrap to create mobile-friendly layouts.",
    ],
  },
];

export type ProjectData = {
  title: string;
  subtitle: string;
  tags: string[];
  description: string;
  contribution?: string;
  features?: string[];
  cover: string;
  gallery?: string[];
  galleryLabels?: string[];
  work?: boolean;
  highlight?: boolean;
  cropRight?: boolean;
  github?: string;
  external?: string;
};

export const projects: ProjectData[] = [
  {
    title: "BottlesUp",
    subtitle: "Digital Bottle Service & Venue Management Platform",
    tags: ["FlutterFlow", "Flutter", "Node.js", "REST APIs"],
    description:
      "A digital bottle service and venue management platform for clubs, bars, hotels and nightlife venues. Its web and mobile ecosystem connects patrons, staff, venue managers, owners and administrators.",
    contribution:
      "Built mobile experiences for patrons and staff, alongside the web-based management platform for venue owners, managers and administrators.",
    features: [
      "Bottle inventory and stock management",
      "Staff pour logging and consumption tracking",
      "Digital bottle lockers for patrons",
      "Venue and user management",
      "Real-time operational logs and analytics",
    ],
    cover: "./assets/bottlesup/bottlesupbanner.png",
    gallery: [
      "./assets/bottlesup/bottlesupbanner.png",
      "./assets/bottlesup/dashboardadmin.png",
      "./assets/bottlesup/bottlesupmobile.jpg",
      "./assets/bottlesup/mybottlesmobile.jpg",
      "./assets/bottlesup/dashboardstaffmobile.jpg",
      "./assets/bottlesup/logsadmin.png",
    ],
    galleryLabels: [
      "Project overview banner",
      "Admin dashboard",
      "Patron mobile app",
      "Patron bottle locker",
      "Staff mobile app",
      "Operations logs",
    ],
    cropRight: true,
    work: true,
  },
  {
    title: "iCleanGo",
    subtitle: "AI-Powered Cleaning Service Marketplace",
    tags: ["FlutterFlow", "Flutter", "Firebase", "Node.js", "REST APIs", "AI"],
    description:
      "A Canadian cleaning marketplace connecting customers with independent cleaning professionals through two dedicated mobile apps: Customer and Contractor. The platform supports the full job lifecycle, from AI-assisted estimates to completion verification.",
    contribution:
      "Developed Flutter and FlutterFlow app experiences, including AI-verified media uploads, AI price and time calculations, map tracking and API integrations. Also contributed to AI-powered pricing and image processing.",
    features: [
      "Separate Customer and Contractor applications",
      "AI cleaning estimates based on job details and images",
      "Cleaning job posting and contractor acceptance",
      "Contractor job management and task tracking",
      "Before-and-after photo and video documentation",
      "Digital cleaning checklists and verification",
    ],
    cover: "./assets/icleango/icleangobanner.png",
    gallery: [
      "./assets/icleango/icleangobanner.png",
      "./assets/icleango/icleangocontractorbanner.png",
      "./assets/icleango/icleangoadmindashboard.png",
      "./assets/icleango/icgcommandcenteradmin.png",
      "./assets/icleango/icgcontractor.png",
      "./assets/icleango/icgagencycenter.png",
    ],
    galleryLabels: [
      "Customer app banner",
      "Contractor app banner",
      "Admin dashboard",
      "Command center",
      "Contractor app",
      "Agency center",
    ],
    cropRight: true,
    work: true,
  },
  {
    title: "Mabani Mend",
    subtitle: "Smart Property Management & Maintenance Platform",
    tags: ["FlutterFlow", "Flutter", "REST APIs"],
    description:
      "A property management application that streamlines communication and maintenance coordination between owners, tenants, administrators and technicians. Teams can manage properties, report issues and track resolution in one place.",
    contribution:
      "Developed the application using Flutter and FlutterFlow, implementing user interfaces, application workflows and backend API integrations.",
    features: [
      "Virtual building and property management",
      "Secure access codes and user management",
      "Maintenance issue reporting and tracking",
      "Real-time notifications and updates",
      "Owner, tenant and technician coordination",
    ],
    cover: "./assets/mabani/mabanimendbanner.png",
    gallery: [
      "./assets/mabani/mabanimendbanner.png",
      "./assets/mabani/dashboardweb.png",
      "./assets/mabani/Screenshot 2026-01-03 130336.png",
      "./assets/mabani/Screenshot 2026-01-05 114946.png",
      "./assets/mabani/Screenshot 2026-01-08 110218.png",
      "./assets/mabani/Screenshot 2026-02-04 152724.png",
    ],
    galleryLabels: [
      "Project overview banner",
      "Web dashboard",
      "Mobile app screen 1",
      "Mobile app screen 2",
      "Mobile app screen 3",
      "Mobile app screen 4",
    ],
    work: true,
  },
  {
    title: "Virsa FM",
    subtitle: "Punjabi Audiobook & E-book Platform",
    tags: ["FlutterFlow", "Flutter", "Firebase", "REST APIs"],
    description:
      "A digital reading and listening platform for Punjabi literature, Sikh history, Gurbani and cultural storytelling, with audiobooks, eBooks, children's stories, inspirational content and historical documentaries.",
    contribution:
      "Contributed to mobile application development, implementing UI and application functionality for the digital content experience.",
    features: [
      "Punjabi audiobooks covering Gurbani and Sikh history",
      "Ad-free listening experience",
      "Children's moral stories and folk tales",
      "Timestamped notes while listening",
      "Digital eBooks for children and adults",
      "Offline audiobook downloads and listening",
    ],
    cover: "./assets/vfm/virsafmbanner.png",
    gallery: [
      "./assets/vfm/virsafmbanner.png",
      "./assets/vfm/vfmapplinks.png",
      "./assets/vfm/IMG_20261211_121526.jpg",
      "./assets/vfm/IMG_20261211_121550.jpg",
      "./assets/vfm/IMG_20261211_121617.jpg",
      "./assets/vfm/IMG_20261211_121651.jpg",
    ],
    galleryLabels: [
      "Project overview banner",
      "App links",
      "Mobile app screen 1",
      "Mobile app screen 2",
      "Mobile app screen 3",
      "Mobile app screen 4",
    ],
    work: true,
  },
  {
    title: "Health Buddy",
    subtitle: "AI Chatbot",
    tags: ["FlutterFlow", "Node.js", "Socket.io", "AI"],
    description:
      "A real-time AI chatbot for instant messaging, developed with FlutterFlow and Node.js. Selected as a BuildFest'25 Grand Finalist.",
    cover: "./assets/bottlesup/dashboardmobile.jpg",
    gallery: [
      "./assets/bottlesup/dashboardmobile.jpg",
      "./assets/bottlesup/mybottlesmobile.jpg",
      "./assets/bottlesup/mybottlesusagemobile.jpg",
      "./assets/bottlesup/profilemobile.jpg",
    ],
  },
  {
    title: "2047 Tiranga Mudra",
    subtitle: "Flag Donation Website",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    description:
      "A responsive website for a flag donation initiative with API-driven features and a mobile-friendly interface.",
    cover: "./assets/bottlesup/bottelsadmin.png",
    gallery: [
      "./assets/bottlesup/bottelsadmin.png",
      "./assets/bottlesup/dashboardadmin.png",
      "./assets/bottlesup/logsadmin.png",
      "./assets/bottlesup/venuesadmin.png",
    ],
  },
  {
    title: "Rupal Films Pvt. Ltd.",
    subtitle: "Responsive Business Website",
    tags: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    description:
      "A responsive business website optimized across desktop and mobile devices, with testing and debugging for reliable functionality.",
    cover: "./assets/bottlesup/logsadmin.png",
    gallery: [
      "./assets/bottlesup/logsadmin.png",
      "./assets/bottlesup/dashboardadmin.png",
      "./assets/bottlesup/notificationadmin.png",
      "./assets/bottlesup/staffprofileweb.png",
    ],
  },
];

export type CertificateData = {
  title: string;
  date: string;
  course: string;
  image?: string;
  pdf?: string;
};

export const certificates: CertificateData[] = [
  {
    title: "Flutter & Dart: The Complete Guide",
    date: "September 4, 2026",
    course: "Udemy",
    image: "./assets/certificates/flutter-certificate-preview.jpg",
    pdf: "./assets/certificates/FlutterCertificate.pdf",
  },
  {
    title: "FlutterFlow Enterprise Expert 2025",
    date: "August 7, 2025",
    course: "FlutterFlow",
    image: "./assets/certificates/flutterflowexpertcertificate.jpg",
  },
  {
    title: "Blockchain-Powered Secure Federated Learning",
    date: "November 23-24, 2023",
    course: "IEEE-sponsored ICAICCIT 2023 research paper",
    image: "./assets/certificates/researchpaper.jpg",
  },
  {
    title: "Building Netflix Clone using React",
    date: "November 19, 2022",
    course: "LetsUpgrade",
    image: "./assets/certificates/netflixcloneprojectcertificate.jpg",
  },
];

export type CommunityData = {
  title: string;
  subtitle: string;
  description: string;
  images: [string, string, string];
};

export const community: CommunityData[] = [
  {
    title: "FlutterFlow Build Fest '25 - Grand Finalist",
    subtitle: "July 2025 · Google Office, Bangalore",
    description:
      "Shortlisted to represent Trynocode at the grand final, where I presented Health Buddy with our CTO, Manish Jamwal, to the FlutterFlow and Google teams.",
    images: [
      "./assets/events/buildfest2.jpg",
      "./assets/events/buildfestgift.jpg",
      "./assets/events/buildfestmain.jpg",
    ],
  },
  {
    title: "AI Prompt-a-thon - Judge & Coordinator",
    subtitle: "September 12, 2026 · KIET Deemed to be University",
    description:
      "Represented Trynocode as part of the judging and coordination team. Joined students as they explored AI, shared ideas and built solutions, supporting the collaboration between Trynocode and KIET.",
    images: [
      "./assets/events/promptathonjudging.jpg",
      "./assets/events/promptathondiscussion.jpg",
      "./assets/events/promptathonmine.jpg",
    ],
  },
];

export type Social = {
  label: string;
  href: string;
  asset?: string;
  icon?: IconName;
};

export const socials: Social[] = [
  {
    label: "Email",
    href: "mailto:madhavkeshav123@gmail.com",
    icon: "mail",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/madhav-ojha-373926212/",
    asset: "./assets/socials/linkedin.svg",
  },
  {
    label: "GitHub",
    href: "https://github.com/MadhavDrax",
    asset: "./assets/socials/github.svg",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/MadhavOjha/",
    icon: "code",
  },
];

export const cvUrl = "./assets/MadhavCVFlutterMain.pdf";
