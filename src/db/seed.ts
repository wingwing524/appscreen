import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { templates, deviceFrames } from "./schema";

const queryClient = postgres(process.env.DATABASE_URL!);
const db = drizzle(queryClient);

const DEVICE_FRAME_SEEDS = [
  {
    name: "iPhone 16 Pro Max",
    slug: "iphone-16-pro-max",
    platform: "ios",
    deviceType: "phone",
    frameImageUrl: "/devices/iphone-16-pro-max.svg",
    screenOffsetX: 42,
    screenOffsetY: 58,
    screenWidth: 456,
    screenHeight: 844,
    frameWidth: 540,
    frameHeight: 960,
    exportWidth: 1320,
    exportHeight: 2868,
    colors: [{ name: "Natural Titanium", frameUrl: "/devices/iphone-16-pro-max.svg" }],
    sortOrder: 0,
  },
  {
    name: "iPhone 15 Pro",
    slug: "iphone-15-pro",
    platform: "ios",
    deviceType: "phone",
    frameImageUrl: "/devices/iphone-15-pro.svg",
    screenOffsetX: 42,
    screenOffsetY: 58,
    screenWidth: 456,
    screenHeight: 844,
    frameWidth: 540,
    frameHeight: 960,
    exportWidth: 1290,
    exportHeight: 2796,
    colors: [{ name: "Natural Titanium", frameUrl: "/devices/iphone-15-pro.svg" }],
    sortOrder: 1,
  },
  {
    name: 'iPad Pro 13"',
    slug: "ipad-pro-13",
    platform: "ios",
    deviceType: "tablet",
    frameImageUrl: "/devices/ipad-pro-13.svg",
    screenOffsetX: 30,
    screenOffsetY: 30,
    screenWidth: 480,
    screenHeight: 640,
    frameWidth: 540,
    frameHeight: 700,
    exportWidth: 2064,
    exportHeight: 2752,
    colors: [{ name: "Space Black", frameUrl: "/devices/ipad-pro-13.svg" }],
    sortOrder: 2,
  },
  {
    name: "Pixel 8 Pro",
    slug: "pixel-8-pro",
    platform: "android",
    deviceType: "phone",
    frameImageUrl: "/devices/pixel-8-pro.svg",
    screenOffsetX: 42,
    screenOffsetY: 58,
    screenWidth: 456,
    screenHeight: 844,
    frameWidth: 540,
    frameHeight: 960,
    exportWidth: 1080,
    exportHeight: 1920,
    colors: [{ name: "Obsidian", frameUrl: "/devices/pixel-8-pro.svg" }],
    sortOrder: 3,
  },
  {
    name: "Samsung Galaxy S24",
    slug: "galaxy-s24",
    platform: "android",
    deviceType: "phone",
    frameImageUrl: "/devices/galaxy-s24.svg",
    screenOffsetX: 42,
    screenOffsetY: 58,
    screenWidth: 456,
    screenHeight: 844,
    frameWidth: 540,
    frameHeight: 960,
    exportWidth: 1080,
    exportHeight: 1920,
    colors: [{ name: "Phantom Black", frameUrl: "/devices/galaxy-s24.svg" }],
    sortOrder: 4,
  },
];

// Helper to create a basic Fabric.js canvas JSON for a template
function makeSlide(options: {
  bgColor: string;
  title: string;
  subtitle: string;
  titleColor?: string;
  subtitleColor?: string;
}) {
  return {
    version: "7.0.0",
    objects: [
      {
        type: "rect",
        left: 0,
        top: 0,
        width: 540,
        height: 960,
        fill: options.bgColor,
        selectable: false,
        evented: false,
      },
      {
        type: "textbox",
        originX: "center",
        left: 270,
        top: 100,
        width: 480,
        text: options.title,
        fontSize: 40,
        fontFamily: "Poppins, sans-serif",
        fontWeight: "bold",
        fill: options.titleColor || "#ffffff",
        textAlign: "center",
      },
      {
        type: "textbox",
        originX: "center",
        left: 270,
        top: 170,
        width: 480,
        text: options.subtitle,
        fontSize: 20,
        fontFamily: "Inter, sans-serif",
        fontWeight: "normal",
        fill: options.subtitleColor || "#ffffffcc",
        textAlign: "center",
      },
    ],
    background: options.bgColor,
  };
}

const TEMPLATE_SEEDS = [
  {
    name: "Fitness Dark",
    description: "Bold dark theme for fitness and workout apps",
    category: "fitness",
    platform: "ios",
    thumbnailUrl: "/templates/fitness-dark.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#1a1a2e", title: "Track Your Workouts", subtitle: "Stay on top of your fitness goals" }),
      makeSlide({ bgColor: "#16213e", title: "Personalized Plans", subtitle: "AI-powered workout routines" }),
    ],
  },
  {
    name: "Finance Gradient",
    description: "Clean gradient design for banking and finance apps",
    category: "finance",
    platform: "ios",
    thumbnailUrl: "/templates/finance-gradient.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#0f3460", title: "Smart Banking", subtitle: "Manage your money effortlessly" }),
      makeSlide({ bgColor: "#1a1a4e", title: "Instant Transfers", subtitle: "Send money in seconds" }),
    ],
  },
  {
    name: "Social Vibrant",
    description: "Colorful and energetic design for social apps",
    category: "social",
    platform: "both",
    thumbnailUrl: "/templates/social-vibrant.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#e94560", title: "Connect with Friends", subtitle: "Share moments that matter" }),
      makeSlide({ bgColor: "#ff6b6b", title: "Discover New People", subtitle: "Expand your social circle" }),
    ],
  },
  {
    name: "Travel Serene",
    description: "Calm, nature-inspired design for travel apps",
    category: "travel",
    platform: "both",
    thumbnailUrl: "/templates/travel-serene.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#0b8457", title: "Explore the World", subtitle: "Plan your next adventure" }),
      makeSlide({ bgColor: "#1d8348", title: "Book Instantly", subtitle: "Best deals on flights and hotels" }),
    ],
  },
  {
    name: "E-commerce Minimal",
    description: "Clean minimal design for shopping apps",
    category: "ecommerce",
    platform: "ios",
    thumbnailUrl: "/templates/ecommerce-minimal.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#f8f9fa", title: "Shop Smarter", subtitle: "Discover curated collections", titleColor: "#1a1a1a", subtitleColor: "#666666" }),
      makeSlide({ bgColor: "#ffffff", title: "Fast Delivery", subtitle: "Get it delivered to your door", titleColor: "#1a1a1a", subtitleColor: "#666666" }),
    ],
  },
  {
    name: "Education Focus",
    description: "Professional design for education and learning apps",
    category: "education",
    platform: "both",
    thumbnailUrl: "/templates/education-focus.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#2c3e50", title: "Learn Anything", subtitle: "Courses from top instructors" }),
      makeSlide({ bgColor: "#34495e", title: "Track Progress", subtitle: "See how far you've come" }),
    ],
  },
  {
    name: "Food Warm",
    description: "Warm appetizing design for food delivery apps",
    category: "food",
    platform: "android",
    thumbnailUrl: "/templates/food-warm.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#d35400", title: "Order Delicious Food", subtitle: "From your favorite restaurants" }),
      makeSlide({ bgColor: "#e74c3c", title: "Fast Delivery", subtitle: "Hot food at your doorstep" }),
    ],
  },
  {
    name: "Productivity Clean",
    description: "Minimalist design for productivity and business apps",
    category: "productivity",
    platform: "ios",
    thumbnailUrl: "/templates/productivity-clean.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#2d3436", title: "Get Things Done", subtitle: "Organize your work and life" }),
      makeSlide({ bgColor: "#636e72", title: "Team Collaboration", subtitle: "Work together seamlessly" }),
    ],
  },
  {
    name: "Gaming Neon",
    description: "Bold neon theme for gaming apps",
    category: "games",
    platform: "both",
    thumbnailUrl: "/templates/gaming-neon.png",
    isPremium: true,
    creditCost: 2,
    slides: [
      makeSlide({ bgColor: "#0a0a23", title: "Level Up", subtitle: "Compete with players worldwide" }),
      makeSlide({ bgColor: "#1a0a2e", title: "Epic Battles", subtitle: "Real-time multiplayer action" }),
    ],
  },
  {
    name: "Music Purple",
    description: "Rich purple theme for music and audio apps",
    category: "music",
    platform: "ios",
    thumbnailUrl: "/templates/music-purple.png",
    isPremium: true,
    creditCost: 2,
    slides: [
      makeSlide({ bgColor: "#4a0e8f", title: "Your Music", subtitle: "Millions of songs at your fingertips" }),
      makeSlide({ bgColor: "#6c3483", title: "Discover Weekly", subtitle: "New music picked just for you" }),
    ],
  },
  {
    name: "Photography Mono",
    description: "Elegant monochrome design for photography apps",
    category: "photography",
    platform: "ios",
    thumbnailUrl: "/templates/photography-mono.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#1a1a1a", title: "Capture Beauty", subtitle: "Professional editing tools" }),
      makeSlide({ bgColor: "#2d2d2d", title: "Share Your Vision", subtitle: "Build your photography portfolio" }),
    ],
  },
  {
    name: "Entertainment Bold",
    description: "Bold, attention-grabbing design for entertainment apps",
    category: "entertainment",
    platform: "both",
    thumbnailUrl: "/templates/entertainment-bold.png",
    isPremium: false,
    creditCost: 0,
    slides: [
      makeSlide({ bgColor: "#b71c1c", title: "Stream Everything", subtitle: "Movies, shows, and more" }),
      makeSlide({ bgColor: "#880e4f", title: "Watch Offline", subtitle: "Download for later" }),
    ],
  },
];

async function seed() {
  console.log("Seeding device frames...");
  for (const frame of DEVICE_FRAME_SEEDS) {
    await db
      .insert(deviceFrames)
      .values(frame)
      .onConflictDoUpdate({
        target: deviceFrames.slug,
        set: {
          name: frame.name,
          frameImageUrl: frame.frameImageUrl,
          exportWidth: frame.exportWidth,
          exportHeight: frame.exportHeight,
          colors: frame.colors,
        },
      });
  }
  console.log(`  Seeded ${DEVICE_FRAME_SEEDS.length} device frames`);

  console.log("Seeding templates...");
  for (const tmpl of TEMPLATE_SEEDS) {
    await db.insert(templates).values(tmpl).onConflictDoNothing();
  }
  console.log(`  Seeded ${TEMPLATE_SEEDS.length} templates`);

  console.log("Done!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
