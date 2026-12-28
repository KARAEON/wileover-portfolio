import type { LucideIcon } from "lucide-react";
import { CalendarDays, Mail, MicVocal, Music4, Users } from "lucide-react";

export type HeaderAction = {
  label: string;
  href?: string;
  icon: LucideIcon;
  variant: "primary" | "secondary";
  action?: "contact";
};

export type TechStackGroup = {
  title: string;
  items: string[];
};

export type Project = {
  title: string;
  lastUpdated?: string;
  description: string;
  badge: string;
  details: string[];
  previewImage?: string;
  previewUrl?: string;
  demoAccounts?: { label: string; href: string; email: string; password: string }[];
  publicAccess?: {
    teacher: { href: string; email: string; password: string };
    student: { href: string; sectionCode: string; firstName: string; middleName: string; lastName: string };
  };
  action?: {
    type: "download";
    href: string;
    label: string;
  };
};

export type ExperienceItem = {
  title: string;
  organization: string;
  year: string;
  active?: boolean;
  highlight?: boolean;
  announcementUrl?: string;
};

export type Recommendation = {
  quote: string;
  name: string;
  role: string;
};

export type UtilityItem = {
  label: string;
  value?: string;
  href?: string;
  icon?: LucideIcon;
  external?: boolean;
  action?: "contact";
  showValue?: boolean;
  valueEmphasis?: "label" | "value";
};

export type UtilityCard = {
  title: string;
  variant: "member-list" | "social-list" | "speaking-panel" | "contact-list";
  description?: string;
  items?: UtilityItem[];
  footerItem?: UtilityItem;
};

export type GalleryItem = {
  title: string;
  subtitle: string;
  imageSrc: string;
};

export const portfolioContent = {
  // Replace the values in this object with your own content, links, and credentials.
  name: "Wileover Gordove",
  role: "Full-Stack Software Developer (Backend Focus)",
  location: "Catbalogan City, Samar",
  email: "wileover@gmail.com",
  resumePath: "/resume.pdf",
  seo: {
    description:
      "Wileover Gordove is a full-stack software developer and BS Information Technology student focused on backend development, REST APIs, and relational databases.",
    keywords: [
      "IT student portfolio",
      "backend developer portfolio",
      "student backend developer",
      "full-stack developer portfolio",
      "API developer portfolio",
      "Node.js portfolio",
      "software engineering student",
    ],
  },
  header: {
    badge: {
      label: "TRON Cup Qualifiers Champion \u2022 Daloy Awards 2026",
      href: "#awards-gallery",
    },
    actions: [
      {
        label: "Schedule a Call",
        href: "https://cal.com/erikson995-gaming-yt-1dzbvt/15min?overlayCalendar=true",
        icon: CalendarDays,
        variant: "primary",
      },
      {
        label: "Send Email",
        icon: Mail,
        variant: "secondary",
        action: "contact",
      },
    ] satisfies HeaderAction[],
  },
  about: {
    paragraphs: [
      "I'm a BS Information Technology student and full-stack software developer with a focus on backend development. I build web applications with Laravel and Next.js, with a particular interest in REST APIs, relational databases, and the workflows they support.",
      "I contribute as a developer on collaborative projects. My work on GuardaIner helped the team reach finalist status at Visayas ClusterRice, and I helped develop the flood warning system that won IT Fair 2023. A project I worked on also earned Top 6 recognition at rSCENE 2025.",
      "I'm seeking a software development internship or junior developer role where I can contribute across the stack and deepen my backend experience.",
    ],
  },
  techStack: [
    {
      title: "Frontend",
      items: ["JavaScript", "TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "Livewire", "Alpine.js", "Framer Motion"],
    },
    {
      title: "Backend",
      items: ["PHP", "Laravel", "Node.js", "Python", "REST APIs", "Prisma", "Auth.js", "Server-Sent Events"],
    },
    {
      title: "Data, Maps & 3D",
      items: ["SQL", "PostgreSQL", "MySQL", "MariaDB", "SQLite", "Redis", "Leaflet", "MapLibre GL", "Three.js", "React Three Fiber", "Chart.js"],
    },
    {
      title: "Deployment",
      items: ["Git", "GitHub", "Vercel", "Vercel Blob", "Docker"],
    },
  ] satisfies TechStackGroup[],
  projects: [
    {
      title: "Daloy",
      lastUpdated: "Oct 2026",
      description:
        "A water economy decision sandbox for exploring smarter, more resilient water planning.",
      badge: "Startup Challenge 1st Runner-Up · rSCENE 2026 Hackathon 3rd Runner-Up",
      details: [
        "Built with Team KRAEON for the Philippine Startup Challenge Eastern Visayas regional pitching competition and the rSCENE 2026 hackathon.",
        "Daloy helps communities explore water allocation, reservoirs, and planning scenarios through an interactive decision sandbox.",
      ],
      previewUrl: "https://duloy.vercel.app/#demo",
      previewImage: "/daloy-preview.png",
    },
    {
      title: "Lumi Adventures (Gamified LMS)",
      lastUpdated: "Nov 2026",
      description:
        "A gamified learning platform with student activities, progress tracking, and teacher analytics.",
      badge: "Laravel · Livewire · MySQL",
      details: [
        "Students can explore lessons, complete interactive activities, and follow their scores and progress.",
        "Teachers can manage classes and lessons, review analytics, and plan interventions based on student performance.",
      ],
      previewUrl: "https://gamifiedlms.onrender.com/login",
      previewImage: "/gamified-lms-preview.png",
      publicAccess: {
        teacher: {
          href: "https://gamifiedlms.onrender.com/login",
          email: "portfolio.demo.teacher@glms.test",
          password: "LumiPortfolioDemo2026!",
        },
        student: {
          href: "https://gamifiedlms.onrender.com/student/login",
          sectionCode: "12345",
          firstName: "Wileover",
          middleName: "F",
          lastName: "Gordove",
        },
      },
    },
    {
      title: "Virtual Museum",
      lastUpdated: "Dec 2026",
      description: "A hackathon project that turns museum storytelling into an interactive virtual experience.",
      badge: "Hackathon Project",
      details: [
        "Built during a hackathon, this project focused on creating a virtual museum where users can explore exhibits in a more engaging digital format.",
        "The goal was to make cultural and historical content feel more accessible, interactive, and easy to experience even without being physically on site.",
      ],
    },
    {
      title: "PassABuy",
      lastUpdated: "Dec 2025",
      description: "An Android ordering app where users tell the rider what they want to buy, similar to a Foodpanda-style flow.",
      badge: "Android APK",
      details: [
        "PassABuy is a mobile app I created for users who want a simpler way to request food or other items through a rider.",
        "Instead of ordering from a fixed catalog, the user can directly tell the rider what they want to buy, making the app flexible for custom requests.",
      ],
      previewImage: "/passabuy-preview.webp",
      action: {
        type: "download",
        href: "/PassABuy.apk",
        label: "Download APK",
      },
    },
  ] satisfies Project[],
  commissionProjects: [
    {
      title: "PRIMARK",
      lastUpdated: "Dec 2026",
      description:
        "A market management system for organizing vendor stalls, contracts, bills, payments, and market updates.",
      badge: "PHP | MySQL | Market Administration",
      details: [
        "Built for market administrators and vendors, with separate dashboards and workflows for each role.",
        "Administrators can manage vendor applications and documents, stalls, contracts, daily taxes, utility bills, and payment reviews. Vendors can view charges, submit payment proof, and track their payment history.",
        "The latest version also includes due date reminders and SMS notification support when a provider is configured.",
      ],
      previewImage: "/commissions/primark-preview.jpg",
      previewUrl: "https://primark-stall-rental-three.vercel.app/",
    },
    {
      title: "AgriMarket Connect",
      lastUpdated: "Dec 2026",
      description:
        "An agricultural marketplace that connects local farmers with buyers and Municipal Agriculture Office support.",
      badge: "Next.js | TypeScript | Prisma | Leaflet",
      details: [
        "Farmers can publish produce listings with photos, locations, and harvest timing. Buyers can place direct orders for available produce or reserve upcoming harvests.",
        "Supports self-managed and MAO-assisted farmers, public buyer registration, transaction-linked messaging, and role-based administration.",
        "Includes map-assisted location entry, operational CSV exports, and optional Redis-backed live updates.",
      ],
      previewImage: "/commissions/agrimarket-updated-preview.jpg",
      previewUrl: "https://agriconnect-tawny-ten.vercel.app/",
    },
    {
      title: "Passenger Boat Scheduling System",
      lastUpdated: "Dec 2026",
      description:
        "A passenger boat booking site for finding published departures, reserving a trip, and keeping boarding information together.",
      badge: "Passenger Reservations | Trip Updates",
      details: [
        "Passengers can find available boat departures and reserve a published trip, with routes such as Daram to Catbalogan shown on the site.",
        "The site also provides reservation lookup, trip updates, and practical information for passengers before they head to the port.",
      ],
      previewImage: "/commissions/passenger-boat-preview.webp",
      previewUrl: "https://passenger-boat-scheduling.vercel.app/",
    },
  ] satisfies Project[],
  experience: [
    {
      title: "IT Student Developer",
      organization: "Academic and personal projects",
      year: "2026",
      active: true,
    },
    {
      title: "TRON Cup 2027 Qualifiers — Champion",
      organization:
        "Samar State University won the 8th Infantry Division’s Cyber Defense Exercise Qualifiers on December 14–15, 2026, earning a spot at the national TRON Cup 2027 representing the division and Eastern Visayas.",
      year: "2026",
      highlight: true,
      announcementUrl: "https://www.facebook.com/share/p/1JwWKjiXSb/",
    },
    {
      title: "Daloy — Startup Challenge 1st Runner-Up",
      organization: "Philippine Startup Challenge XI, Eastern Visayas Regional Pitching Competition organized by DICT Region VIII",
      year: "2026",
      highlight: true,
      announcementUrl: "https://www.facebook.com/share/p/1EAFJshbYW/",
    },
    {
      title: "rSCENE 2026 Hackathon — 3rd Runner-Up",
      organization: "48-hour hackathon at the Regional Smart Communities Exposition, Catbalogan City",
      year: "2026",
      highlight: true,
    },
    {
      title: "ClusterRice Finalist Developer",
      organization: "GuardaIner project at the Visayas ClusterRice innovation event",
      year: "2025",
      highlight: true,
    },
    {
      title: "rSCENE Hackathon Top 6",
      organization: "Regional smart communities hackathon recognition in Catbalogan City",
      year: "2025",
      highlight: true,
    },
    {
      title: "UI and Motion Practice",
      organization: "Independent design-to-code studies",
      year: "2024",
    },
    {
      title: "Networking and Systems Coursework",
      organization: "BS Information Technology",
      year: "2024",
    },
    {
      title: "IT Fair Champion",
      organization: "Champion award for an early flood warning system project",
      year: "2023",
      highlight: true,
    },
    {
      title: "Started coding",
      organization: "First projects and experiments",
      year: "2022",
    },
  ] satisfies ExperienceItem[],
  recommendations: [
    {
      quote:
        "Their project stood out because it was both well-developed and genuinely original. It was the first time I had seen a concept like that presented in this way, and the team delivered it with strong execution and clear potential.",
      name: "rSCENE Judge",
      role: "Hackathon Evaluator",
    },
    {
      quote:
        "He is quick in development and consistently delivers quality output. What stands out most is his ability to work efficiently without compromising the standard of the final result.",
      name: "Sir Mar June Jaba-an Gabon",
      role: "Teacher / Project Adviser",
    },
  ] satisfies Recommendation[],
  accessCard: {
    eyebrow: "ACCESS CARD",
    title: "IT STUDENT PORTFOLIO",
    memberLabel: "Focus",
    memberValue: "Backend systems and full-stack development",
    footerLabel: "Builder",
    qrLabel: "2026",
    bannerTag: "OPEN TO WORK",
    bannerText: "Available for internships, collaborations, and freelance student projects.",
  },
  utilityCards: [
    {
      title: "Social Links",
      variant: "social-list",
      items: [
        {
          label: "TikTok",
          value: "tiktok.com/@keisttt",
          href: "https://www.tiktok.com/@keisttt",
          icon: Music4,
          external: true,
          showValue: false,
        },
        {
          label: "Facebook",
          value: "facebook.com/WileoverGwapo",
          href: "https://www.facebook.com/WileoverGwapo",
          icon: Users,
          external: true,
          showValue: false,
        },
      ],
    },
    {
      title: "Speaking",
      variant: "speaking-panel",
      description:
        "Open to student panels, classroom demos, and portfolio walkthroughs about backend development, APIs, and software project building.",
      footerItem: {
        label: "Get in touch",
        action: "contact",
        icon: MicVocal,
      },
    },
    {
      title: "Contact",
      variant: "contact-list",
      items: [
        {
          label: "Email",
          value: "wileover@gmail.com",
          href: "mailto:wileover@gmail.com",
          icon: Mail,
          valueEmphasis: "value",
        },
        {
          label: "Let's Talk",
          value: "Open the contact form",
          action: "contact",
          icon: Mail,
          valueEmphasis: "value",
        },
        {
          label: "Schedule a Call",
          value: "Book a time with me",
          href: "https://cal.com/erikson995-gaming-yt-1dzbvt/15min?overlayCalendar=true",
          icon: CalendarDays,
          external: true,
          valueEmphasis: "value",
        },
      ],
    },
  ] satisfies UtilityCard[],
  gallery: [
    {
      title: "TRON Cup 2027 Qualifiers Champion Plaque",
      subtitle: "The champion plaque awarded to Samar State University, alongside Wileover Gordove’s participation certificate.",
      imageSrc: "/awards/tron-cup-champion-certificate.jpg",
    },
    {
      title: "TRON Cup Qualifiers Team Photo",
      subtitle: "The Samar State University team with the championship plaque and participation certificates.",
      imageSrc: "/awards/tron-cup-team.jpg",
    },
    {
      title: "TRON Cup Qualifiers Team Awards",
      subtitle: "The championship plaque and participation certificates presented to the Samar State University team.",
      imageSrc: "/awards/tron-cup-team-awards.jpg",
    },
    {
      title: "Daloy Startup Challenge Award",
      subtitle: "Team KRAEON’s 1st Runner-Up award in the 2026 Eastern Visayas regional pitching competition.",
      imageSrc: "/awards/daloy-startup-award.jpg",
    },
    {
      title: "Daloy Startup Challenge Pitch",
      subtitle: "Team KRAEON presenting Daloy during the Philippine Startup Challenge regional competition.",
      imageSrc: "/awards/daloy-startup-team.jpg",
    },
    {
      title: "rSCENE 2026 Hackathon Recognition",
      subtitle: "3rd Runner-Up recognition for the Daloy team at the 2026 rSCENE hackathon.",
      imageSrc: "/awards/rscene-2026-hackathon-certificate.png",
    },
    {
      title: "rSCENE 2026 Team Photo",
      subtitle: "Celebrating the hackathon award at rSCENE 2026 in Catbalogan City.",
      imageSrc: "/awards/rscene-2026-team.jpg",
    },
    {
      title: "rSCENE 2026 Participation Certificate",
      subtitle: "Certificate of participation in the 48-hour rSCENE 2026 hackathon.",
      imageSrc: "/awards/rscene-2026-participation.png",
    },
    {
      title: "ClusterRice Finalist Project",
      subtitle: "GuardaIner was selected as a finalist at the Visayas ClusterRice innovation event.",
      imageSrc: "/awards/cluster-rice-pitch.jpg",
    },
    {
      title: "ClusterRice Team Photo",
      subtitle: "Finalist team moment during the August 2025 Visayas Cluster showcase.",
      imageSrc: "/awards/cluster-rice-team.jpg",
    },
    {
      title: "Finalist Credentials",
      subtitle: "Event badges from the Visayas ClusterRice finalist run.",
      imageSrc: "/awards/cluster-rice-badges.jpg",
    },
    {
      title: "rSCENE Hackathon Top 6",
      subtitle: "Certificate of recognition for placing 6th at the 2025 regional hackathon.",
      imageSrc: "/awards/rscene-certificate.jpg",
    },
    {
      title: "Regional Hackathon Stage",
      subtitle: "Team recognition moment at rSCENE 2025 in Catbalogan City.",
      imageSrc: "/awards/rscene-stage.jpg",
    },
    {
      title: "IT Fair Champion",
      subtitle: "Champion finish at IT Fair 2023 with an early flood warning system project.",
      imageSrc: "/awards/it-fair-champion.jpg",
    },
    {
      title: "IT Fair Award Moment",
      subtitle: "Additional photo from the IT Fair 2023 champion run.",
      imageSrc: "/awards/it-fair-gallery.jpg",
    },
  ] satisfies GalleryItem[],
  contact: {
    responseTime: "Replies typically within 24 to 48 hours.",
  },
} as const;
