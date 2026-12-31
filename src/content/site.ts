/**
 * All copy, prices, links and image paths.
 * Values in [BRACKETS] are placeholders: replace them before publishing.
 */

/** `crop` takes Tailwind object-position classes, to choose which part of the photo stays visible. */
export type Photo = { src: string; alt: string; crop?: string } | null;
export type Item = { title: string; text: string };
export type TrustIcon =
  | "sun" | "case" | "plane" | "badge" | "people" | "wave" | "ticket" | "bed" | "fork"
  | "screen" | "check" | "clock" | "chat" | "bulb";
export type TrustItem = { name: string; icon?: TrustIcon; logo?: string };
export type Testimonial = { name: string; quote: string; photo: Photo };

const isPlaceholder = (value: string) => value.startsWith("[");
/** Returns undefined while a value is still a placeholder. */
export const ready = (value: string): string | undefined => (isPlaceholder(value) ? undefined : value);

const links = {
  /** WhatsApp chat: country code + number, digits only. The text is pre-filled; visitors can edit it before sending. */
  booking: `https://wa.me/212665224531?text=${encodeURIComponent("Hello! I'd like to book my free English level assessment.")}`,
  email: "[EMAIL]",
  privacy: "[PRIVACY URL]",
  terms: "[TERMS URL]",
  site: "[SITE URL]",
};

const brandName = "[BRAND NAME]";

export const site = {
  brand: {
    name: ready(brandName) ?? "Speak English with Confidence",
    /** Shown in the navigation. Up to two short lines. */
    logoLines: ready(brandName) ? [brandName] : ["Speak English", "with Confidence"],
  },
  links,
  /** Every booking button uses this. Falls back to the final section if the link is a [PLACEHOLDER]. */
  bookingHref: ready(links.booking) ?? "#book",
  /** Opens the chat in a new tab, so the page and video stay open */
  bookingTarget: ready(links.booking) ? { target: "_blank", rel: "noopener noreferrer" } : {},
  meta: {
    title: "Speak English with Confidence | 6-Month Speaking Program",
    description:
      "A 6-month program combining short lessons, live speaking practice and teacher feedback. Book your free English level assessment.",
  },

  /** Put files in /public/images, then set e.g. { src: "/images/teacher.jpg", alt: "..." } */
  photos: {
    videoPoster: null as Photo,
    liveClass: null as Photo,
    teacher: null as Photo,
    learners: null as Photo,
    second: {
      src: "/images/small-groups.jpg",
      alt: "A group of people standing together on the entrance steps of the IMEXO institute",
      crop: "lg:object-[63%_50%]",
    } as Photo,
  },

  nav: { cta: "Book Now" },

  hero: {
    title: "Go from understanding English to speaking it with confidence",
    subtitle:
      "A 6-month program combining short lessons, live speaking practice and teacher feedback, without hours of memorizing grammar rules.",
    cta: "Book Your Free English Level Assessment",
    /** YouTube, Vimeo or .mp4 link. It starts muted when the page opens; browsers block autoplay with sound. */
    // REPLACE BEFORE PUBLISHING: this is Sabri Suby's "How To Build a $200m VSL", not a video about this program.
    video: "https://www.youtube.com/watch?v=Zv6SD4EVSHk",
    soundLabel: "Turn on sound",
  },

  /**
   * Tiles under the video. The first 12 show at once; any extras fade in and out of the first tiles.
   * To show a real logo, add its file: { name: "Partner", logo: "/images/logos/partner.svg" }.
   * Only use logos of companies you really work with or that really featured you.
   */
  trust: {
    label: "Built around real conversation",
    items: [
      { name: "Everyday life", icon: "sun" },
      { name: "Work", icon: "case" },
      { name: "Travel", icon: "plane" },
      { name: "Job interviews", icon: "badge" },
      { name: "Meeting people", icon: "people" },
      { name: "Pronunciation", icon: "wave" },
      { name: "Airports", icon: "ticket" },
      { name: "Hotels", icon: "bed" },
      { name: "Restaurants", icon: "fork" },
      { name: "Group classes", icon: "screen" },
      { name: "Teacher feedback", icon: "check" },
      { name: "Daily practice", icon: "clock" },
      { name: "Introductions", icon: "chat" },
      { name: "Sharing ideas", icon: "bulb" },
      { name: "Small groups", icon: "people" },
    ] satisfies TrustItem[],
  },

  problem: {
    title: "Do you understand English but struggle to speak it?",
    body: [
      "You know plenty of words, but struggle to form sentences. You translate everything in your head, feel nervous about making mistakes, and have no one to practice with. You’ve tried apps and courses without seeing real progress.",
      "The problem isn’t your ability to learn English. It’s the way you’ve been learning it, and the lack of regular speaking practice.",
    ],
    tiles: {
      classes: { stat: "2×", text: "Live classes every week" },
      teacher: { name: "[TEACHER NAME]", role: "Lead English Teacher" },
      progress: { title: "Track your progress monthly", chart: "Speaking confidence", note: "Example" },
      daily: { strong: "15 minutes", text: "of daily practice" },
      months: { stat: "6 months", text: "One clear learning roadmap" },
      groups: { name: "Small groups", role: "Up to 15 students" },
    },
  },

  system: {
    pill: "Practice with learners who share your goals",
    titleStart: "You don’t need more grammar rules. You need a system that gets you",
    titleEnd: "speaking.",
    body: [
      "Instead of focusing only on vocabulary and grammar, our system helps you learn English by using it in real-life situations from your very first lesson.",
      "You’ll follow a clear roadmap, practice live twice a week, and get feedback that shows you exactly what to improve.",
    ],
    name: "The Speak with Confidence System (SCS)",
    short: "SCS",
    mockupAlt:
      "Illustration of the learning dashboard: 15 minutes of practice today, two live classes a week, month 1 of 6 and monthly assessments.",
    tabs: ["Today", "Roadmap", "Lessons", "Live Classes", "Practice", "Feedback", "Progress"],
    stats: [
      ["Today’s practice", "15 min"],
      ["Live classes", "2 / week"],
      ["Current month", "1 of 6"],
      ["Next assessment", "Monthly"],
    ],
  },

  steps: {
    title: "A step-by-step system that takes you from learning English to actually using it:",
    items: [
      { title: "Learn", text: "Discover the useful words and expressions you actually need in everyday life." },
      { title: "Practice", text: "Use what you learn in real conversations and practical situations." },
      { title: "Correct", text: "Receive teacher feedback and improve your pronunciation and speaking skills." },
      { title: "Improve", text: "Track your progress and gradually build your confidence." },
    ] satisfies Item[],
  },

  cta: { label: "Book Your Free English Level Assessment", note: "No commitment required" },

  transformation: {
    title: "What changes when you finally start speaking",
    before: "Before the program",
    after: "Where you’re heading",
    pairs: [
      ["Afraid of making mistakes", "Speaking with greater confidence"],
      ["Constantly translating sentences", "Expressing your ideas more easily"],
      ["Memorizing words", "Using vocabulary in conversations"],
      ["Learning without direction", "Following a clear learning roadmap"],
      ["Struggling to communicate abroad", "Traveling with greater confidence"],
      ["Feeling limited by your English", "Exploring new career opportunities"],
    ],
  },

  offer: {
    title: "Everything you need to develop your English speaking skills",
    items: [
      { title: "6-Month Step-by-Step Training Program", text: "Follow a clear learning roadmap without wasting time searching for the right resources." },
      { title: "Two Live Speaking Classes Every Week", text: "Practice real conversations with your teacher and other students in small groups." },
      { title: "15 Minutes of Daily Practice", text: "Improve your English without completely changing your daily schedule." },
      { title: "Real-Life Conversation Practice", text: "Learn how to communicate in everyday situations, at work and while traveling." },
      { title: "Pronunciation and Speaking Feedback", text: "Understand your mistakes and learn how to express your ideas more clearly." },
      { title: "Monthly Progress Assessments", text: "Measure your improvement and identify the skills you need to develop." },
      { title: "Private Student Community", text: "Practice with other learners who share your goals and stay motivated throughout your journey." },
    ] satisfies Item[],
    bonusLabel: "Included bonuses",
    bonuses: [
      { title: "100 Essential English Phrases", text: "Ready-to-use expressions for everyday conversations." },
      { title: "Job Interview Preparation Pack", text: "Practice common questions and present yourself with confidence." },
      { title: "Travel English Guide", text: "Communicate at airports, hotels, restaurants and more." },
      { title: "30-Day Speaking Challenge", text: "Keep practicing after you complete the program." },
    ] satisfies Item[],
  },

  comparison: {
    title: "What makes this program different?",
    columns: ["Traditional learning", "Our program"],
    rows: [
      ["Main focus", "Grammar memorization", "Real conversations"],
      ["Learning method", "Theory", "Practical application"],
      ["Learning roadmap", "Sometimes unclear", "Structured 6-month plan"],
      ["Live speaking practice", "Limited", "Twice a week"],
      ["Error correction", "Not always available", "Teacher feedback"],
      ["Progress tracking", "Self-assessment", "Monthly assessments"],
      ["Daily commitment", "Often unstructured", "15-minute practice"],
      ["Community", "Individual learning", "Group practice and support"],
    ],
  },

  /** Real testimonials only. The section stays hidden while this list is empty. */
  testimonials: { title: "What our students say", items: [] as Testimonial[] },

  /** CONFIRM BEFORE PUBLISHING: prices, guarantee and group size are example values. */
  pricing: {
    title: "Everything you get when you join",
    inclusions: [
      "Complete 6-month English speaking program",
      "Two live speaking classes every week",
      "Recorded lessons and daily exercises",
      "Real-life conversation simulations",
      "Pronunciation correction and teacher feedback",
      "Monthly progress assessments",
      "Private student community",
      "All four bonuses",
    ],
    plans: [
      { label: "Monthly", price: "$49", unit: "/ month", note: "For 6 months, $294 total.", highlight: false },
      { label: "Pay in full", price: "$249", unit: "", note: "Save $45.", highlight: true },
    ],
    cta: "Book Your Free English Level Assessment",
    note: "Limited to 15 students per group to ensure quality practice and personalized feedback.",
    guarantee: {
      title: "14-Day Money-Back Guarantee",
      text: "If you discover within the first 14 days that the program isn’t right for you, simply request a full refund of the amount paid.",
    },
  },

  final: {
    title: "Imagine yourself speaking English with confidence six months from now",
    text: "You don’t need advanced English skills or hours of study every day. You need a clear roadmap, consistent practice and the right guidance.",
    cta: "Book My Free English Level Assessment",
    note: "No commitment required",
  },

  footer: {
    copyrightYear: 2026,
    disclaimer: "Six months is a learning objective, not a guarantee of fluency. Results vary between students.",
  },
};
