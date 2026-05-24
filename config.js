// ============================================================
// BUSINESS CONFIG — BRAZILIAN JIU-JITSU
// ============================================================

const CONFIG = {
  theme: "fitness",
  business: {
    name: "Brazilian Jiu-Jitsu",
    shortName: "BJJ",
    tagline: "Martial Arts Training & Discipline",
    description:
      "Brazilian Jiu-Jitsu is a martial arts school in Troy, Michigan, offering structured classes for all skill levels, focusing on ground fighting, submissions, and self-defense.",
    type: "service",
    founded: "",
  },
  branding: {
    primaryColor: "#1e3a8a",
    secondaryColor: "#2563eb",
    accentColor: "#60a5fa",
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#eff6ff",
    fontHeading: "Montserrat",
    fontBody: "Inter",
  },
  contact: {
    phone: "(248) 555-0000",
    phoneRaw: "2485550000",
    email: "info@bjjtroy.com",
    address: {
      street: "",
      city: "Troy",
      state: "MI",
      zip: "48083",
    },
    website: "",
    mapsEmbed: "",
  },
  hours: [
    { days: "Monday – Friday", time: "6:00 AM – 9:00 PM" },
    { days: "Saturday", time: "8:00 AM – 5:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  assets: { heroVideo: "" },
  preloader: { text: "Preparing your training...", logoText: "BJJ" },
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Classes", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],
  hero: {
    taglineWords: ["Train", "Fight", "Learn", "Grow"],
    title: "Brazilian Jiu-Jitsu",
    titleEmoji: "🥋",
    description:
      "Join our BJJ school for expert instruction, supportive community, and training that builds confidence and skill.",
    stats: [
      { number: 0, label: "Reviews" },
      { number: 0, label: "Rating" },
    ],
    primaryBtn: { label: "Join a Class", href: "#contact" },
    secondaryBtn: { label: "Our Programs", href: "#services" },
    scrollText: "Scroll to learn more",
  },
  featured: {
    enabled: true,
    subtitle: "Our Programs",
    heading: "BJJ Training for All Levels",
    description:
      "From beginner fundamentals to advanced competition training, our classes are designed to develop technique, fitness, and confidence.",
    ctaLabel: "Enroll Now →",
    ctaHref: "#contact",
    items: [
      {
        name: "Beginner Fundamentals",
        description: "Core techniques, positions, and safety basics.",
        badge: "Start Here",
      },
      {
        name: "Intermediate Training",
        description: "Refine techniques, sparring, and strategy.",
        badge: "",
      },
      {
        name: "Advanced Competition",
        description: "High-level drills, competition prep, and conditioning.",
        badge: "",
      },
    ],
  },
  experience: {
    enabled: true,
    subtitle: "Our Approach",
    heading: "Learn, Train, Excel",
    badgeNumber: "01",
    badgeText: "Expert Coaching",
    imageAlt: "BJJ class in session",
    features: [
      {
        icon: "🤼",
        title: "Hands‑On Instruction",
        description: "Small class sizes for personalized feedback.",
      },
      {
        icon: "💪",
        title: "Fitness & Conditioning",
        description:
          "Strength, flexibility, and cardio integrated into training.",
      },
      {
        icon: "🧠",
        title: "Technique Focus",
        description: "Emphasis on proper form and safe progression.",
      },
      {
        icon: "🏆",
        title: "Competition Support",
        description: "Coaching for tournaments and goal setting.",
      },
    ],
  },
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "Building a Community of Martial Artists",
    paragraphs: [
      "Our school was founded to bring high‑quality BJJ instruction to Troy and surrounding areas. We foster a supportive environment where students of all ages can grow.",
      "Our experienced instructors are dedicated to helping each student achieve their personal goals, whether that’s fitness, self‑defense, or competition success.",
    ],
    quote: '"The mat is where confidence is built."',
    quoteTranslation: "Our training empowers confidence and resilience.",
    pullQuote:
      "We don’t just teach techniques; we build character and community.",
    pullQuoteAuthor: "Brazilian Jiu-Jitsu Team",
    ctaLabel: "Start Training",
    ctaHref: "#contact",
  },
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Classes & Programs",
    cards: [
      {
        emoji: "🥋",
        title: "Kids Classes",
        body: "Fun, safe BJJ instruction for children ages 5‑12.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "👊",
        title: "Adult Classes",
        body: "Structured curriculum for adults of all skill levels.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "🏅",
        title: "Competition Prep",
        body: "Intensive training for tournament athletes.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
    ],
  },
  pressQuote: {
    enabled: true,
    quote:
      "Great instructors, friendly atmosphere, and solid technique training.",
    source: "Student Review",
    stars: 5,
  },
  specials: { enabled: false, emoji: "💲", items: [] },
  footer: {
    tagline: "Brazilian Jiu-Jitsu — Train, Fight, Grow",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Classes", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};
