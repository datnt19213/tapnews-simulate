// Base interface for common properties
export interface BaseCard {
  type: "promo" | "info" | "feature";
  id: string; // Added id field
  title: string;
  imageUrl?: string;
  timestamp: string;
  squads?: string; // Added squads as optional
  isReport?: boolean; // Added isReport as optional
  username?: string;
  fullName?: string;
  detailType: "self" | "share" | "video";
}

// Interface for Promotional Card
export interface PromoCard extends BaseCard {
  type: "promo";
  discount: string;
  promoCode: string;
  ctaText: string;
  isPromoted: boolean;
  isViewed: boolean;
}

// Interface for Informational Card
export interface InfoCard extends BaseCard {
  type: "info";
  description: string;
  tags: string[];
  readTime: string;
  avatar: string;
  techIcon: string;
  interactions: number;
}

// Interface for Feature Card
export interface FeatureCard extends BaseCard {
  type: "feature";
  description: string;
  techIcon: string;
  tags: string[];
  readTime: string;
  isViewed: boolean;
}

// Union type for all card types
export type CardData = PromoCard | InfoCard | FeatureCard;

// Array type
export type CardDataList = CardData[];

export const cardDataList: CardDataList = [
  {
    id: "promo-001",
    type: "promo" as const,
    title:
      "Build Your Own Tech Course & Start Earning: 30% off with code '10XR'",

    imageUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?&auto=format&fit=crop&w=1200&q=80",
    discount: "30% OFF",
    promoCode: "10XR",
    ctaText: "Learn More",
    isPromoted: true,
    isViewed: false, // Added required isViewed field
    timestamp: "Jun 06, 2025",
    fullName: "Ismael garcia",
    detailType: "self",
  },
  {
    id: "info-001",
    type: "info" as const,
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    title: "IW Profiler: Your Digital Detective Platform ",
    description: "Uncover Hidden Profiles with Just One Click.",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?&auto=format&fit=crop&w=1200&q=80",
    tags: ["#security", "#cyber", "#osint"],
    timestamp: "May 28, 2025",
    readTime: "7m read time",
    avatar:
      "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    fullName: "Ismael garcia",
    detailType: "share",
    interactions: 7,
  },
  {
    id: "info-001",
    type: "info" as const,
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    title: "IW Profiler: Your Digital Detective Platform ",
    description:
      "I applied internally to grow as a developer—motivated and ready to learn. Instead, I walked into an environment where I was seen as a threat for asking questions and offering help. I was seen as a threat for asking questions and offering help. I was seen as a threat for asking questions and offering help.",
    squads: "Nodejs",
    username: "user1",
    // imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?&auto=format&fit=crop&w=1200&q=80",
    tags: ["#security", "#cyber", "#osint"],
    timestamp: "May 28, 2025",
    readTime: "7m read time",
    avatar:
      "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    fullName: "Ismael garcia",
    detailType: "share",
    interactions: 7,
  },
  // Feature Card (Visual Studio Code)
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    readTime: "3m read",
    isViewed: true, // Added required isViewed field
    fullName: "Ismael garcia",
    detailType: "video",
    isReport: true,
  },
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    fullName: "Ismael garcia",
    detailType: "share",
    readTime: "3m read",
    isViewed: true, // Added required isViewed field
  },
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    fullName: "Ismael garcia",
    readTime: "3m read",
    detailType: "self",
    isViewed: true, // Added required isViewed field
  },
  {
    id: "promo-001",
    type: "promo" as const,
    title:
      "Build Your Own Tech Course & Start Earning: 30% off with code '10XR",
    imageUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
    discount: "30% OFF",
    promoCode: "10XR",
    ctaText: "Learn More",
    fullName: "Ismael garcia",
    isPromoted: true,
    detailType: "self",
    isViewed: false,
    timestamp: "Jun 06, 2025",
  },
  {
    id: "promo-001",
    type: "promo" as const,
    title:
      "Build Your Own Tech Course & Start Earning: 30% off with code '10XR'",

    imageUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?&auto=format&fit=crop&w=1200&q=80",
    discount: "30% OFF",
    promoCode: "10XR",
    ctaText: "Learn More",
    isPromoted: true,
    isViewed: false, // Added required isViewed field
    timestamp: "Jun 06, 2025",
    fullName: "Ismael garcia",
    detailType: "self",
  },
  {
    id: "info-001",
    type: "info" as const,
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    title: "IW Profiler: Your Digital Detective Platform ",
    description: "Uncover Hidden Profiles with Just One Click.",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?&auto=format&fit=crop&w=1200&q=80",
    tags: ["#security", "#cyber", "#osint"],
    timestamp: "May 28, 2025",
    readTime: "7m read time",
    avatar:
      "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    fullName: "Ismael garcia",
    detailType: "share",
    interactions: 7,
  },
  {
    id: "info-001",
    type: "info" as const,
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    title: "IW Profiler: Your Digital Detective Platform ",
    description:
      "I applied internally to grow as a developer—motivated and ready to learn. Instead, I walked into an environment where I was seen as a threat for asking questions and offering help. I was seen as a threat for asking questions and offering help. I was seen as a threat for asking questions and offering help.",
    squads: "Nodejs",
    username: "user1",
    // imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?&auto=format&fit=crop&w=1200&q=80",
    tags: ["#security", "#cyber", "#osint"],
    timestamp: "May 28, 2025",
    readTime: "7m read time",
    avatar:
      "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    fullName: "Ismael garcia",
    detailType: "share",
    interactions: 7,
  },
  // Feature Card (Visual Studio Code)
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    readTime: "3m read",
    isViewed: true, // Added required isViewed field
    fullName: "Ismael garcia",
    detailType: "video",
    isReport: true,
  },
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    username: "user1",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    fullName: "Ismael garcia",
    detailType: "share",
    readTime: "3m read",
    isViewed: true, // Added required isViewed field
  },
  {
    id: "feature-001", // Fixed id to be unique and reflect the correct type
    type: "feature" as const, // Fixed type to "feature"
    title: "Visual Studio Code now supports Baseline",
    description: "Baseline Support in VS Code",
    squads: "Nodejs",
    imageUrl:
      "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80",
    techIcon:
      "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    timestamp: "Jun 06, 2025",
    tags: ["#security", "#cyber", "#osint"],
    fullName: "Ismael garcia",
    readTime: "3m read",
    detailType: "self",
    isViewed: true, // Added required isViewed field
  },
  {
    id: "promo-001",
    type: "promo" as const,
    title:
      "Build Your Own Tech Course & Start Earning: 30% off with code '10XR",
    imageUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
    discount: "30% OFF",
    promoCode: "10XR",
    ctaText: "Learn More",
    fullName: "Ismael garcia",
    isPromoted: true,
    detailType: "self",
    isViewed: false,
    timestamp: "Jun 06, 2025",
  },
];

export const tocItems = [
  { title: "How I Finally Understood Docker and K...agagaaga" },
  { title: "Containers Are Just Self-Contained Box...gagagagaga" },
  { title: "But What Happens When You Have Mo...agagagagagaga" },
  { title: "The Day It Finally Made Sense" },
  { title: "Advice for Anyone Still Confused" },
];

export const mightLikeItems = [
  {
    title: "Odycjs",
    hot: false,
    reads: 75,
    avatar:
      "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/b7c11ef4e9954addbc4857515fd21609",
    upVotes: 35,
    comments: 12,
  },
  {
    title: "Odycjs",
    hot: false,
    reads: 75,
    avatar:
      "https://media.daily.dev/image/upload/t_logo,f_auto/v1655817725/logos/community",
    upVotes: 35,
    comments: 12,
  },
  {
    title: "Odycjs",
    hot: true,
    reads: 75,
    avatar:
      "https://media.daily.dev/image/upload/s--4IHQgTOw--/f_auto/v1710503712/logos/dailydoseofds",
  },
];

export const bestItems = [
  { title: "Edit is now open source", comments: 12 },
  {
    title:
      "I ditched my laptop for a pocketable mini PC and a pair of AR glasses — here’s what happened",
    comments: 16,
  },
  { title: "Awesome Docker Compose", comments: 10 },
];

export const morePostsItems = [
  { title: "Odycjs", source: "Vuejs&Nuxtjs" },
  { title: "Odycjs", source: "Vuejs&Nuxtjs" },
  { title: "Odycjs", source: "Vuejs&Nuxtjs" },
];

export const squadData = {
  title: "Svelte Developers",
  subtitle: "@svelte_developers",
  description:
    "Join a vibrant community of Svelte developers, where collaboration sparks creativity, and skill-building happens through shared knowledge and support. Connect, learn, and grow...",
  image:
    "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
  bgImage:
    "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
  userList: {
    images: [
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
    ],
    numbers: "2.6K",
  },
  membersCount: "2.6K members",
  accessTag: "@technical",
  button: "Join Squad",
  buttonSmall: "Join",
};

export interface LinkPreview {
  title?: string;
  description?: string;
  images?: string[];
  url?: string;
  siteName?: string;
}

export interface Source {
  name: string;
  username: string;
  url: string;
  description: string;
  slug: string;
}

export const sources: Source[] = [
  {
    name: "daily dev World",
    username: "@dailydevworld",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/ffa4f4ad5e0b4f9096da7a3943bd5ff2",
    description: "A hub for daily development news and trends in the tech world.",
    slug: "daily-dev-world",
  },
  {
    name: "Work Chronicles",
    username: "@workchronicles",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/e173520ec80446be9176a8451b5901e3",
    description: "Humorous takes on work life in tech through cartoons and illustrations.",
    slug: "work-chronicles",
  },
  {
    name: "Zero To Mastery",
    username: "@zerotomastery",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/064efc4834bd43b987bcda02e8ad6709",
    description: "Premium tech courses and community-led learning from beginner to expert.",
    slug: "zero-to-mastery",
  },
  {
    name: "Community Picks",
    username: "@community",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/5004eb44be854b11bc10517031b0ad88",
    description: "Top-rated articles and insights selected by the developer community.",
    slug: "community-picks",
  },
  {
    name: "ThePrimeTime",
    username: "@primeagen",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/ffa4f4ad5e0b4f9096da7a3943bd5ff2",
    description: "Content from ThePrimeagen, a developer known for deep tech dives and streaming.",
    slug: "theprimetime",
  },
  {
    name: "LogRocket",
    username: "@logrocket",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/e173520ec80446be9176a8451b5901e3",
    description: "Frontend performance monitoring and insightful development tutorials.",
    slug: "logrocket",
  },
  {
    name: "freeCodeCamp",
    username: "@freecodecamp",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/064efc4834bd43b987bcda02e8ad6709",
    description: "Open-source platform for learning to code with hands-on tutorials and community.",
    slug: "freecodecamp",
  },
  {
    name: "JS Development",
    username: "@jsdevelopment",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/5004eb44be854b11bc10517031b0ad88",
    description: "JavaScript trends, tips, and best practices from across the web.",
    slug: "js-development",
  },
  {
    name: "Learn Python",
    username: "@lpython",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/ffa4f4ad5e0b4f9096da7a3943bd5ff2",
    description: "Resources and articles for Python enthusiasts and learners.",
    slug: "learn-python",
  },
  {
    name: "Dev World",
    username: "@dev_world",
    url: "https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/e173520ec80446be9176a8451b5901e3",
    description: "A mix of global development stories, tutorials, and engineering culture.",
    slug: "dev-world",
  },
];


export const breakpoints = [
  { minWidth: 0, columns: 1 },
  { minWidth: 656, columns: 1 },
  { minWidth: 1020, columns: 2 },
  { minWidth: 1260, columns: 3 },
  { minWidth: 1600, columns: 4 },
  { minWidth: 1908, columns: 5 },
  { minWidth: 2216, columns: 6 },
];
