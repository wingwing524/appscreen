export const TEMPLATE_CATEGORIES = [
  { slug: "social", label: "Social / Messaging" },
  { slug: "fitness", label: "Fitness / Health" },
  { slug: "finance", label: "Finance / Banking" },
  { slug: "travel", label: "Travel / Navigation" },
  { slug: "ecommerce", label: "E-commerce / Shopping" },
  { slug: "food", label: "Food / Delivery" },
  { slug: "education", label: "Education / Learning" },
  { slug: "entertainment", label: "Entertainment / Media" },
  { slug: "productivity", label: "Productivity / Business" },
  { slug: "games", label: "Games" },
  { slug: "photography", label: "Photography" },
  { slug: "music", label: "Music" },
  { slug: "weather", label: "Weather" },
] as const;

export type TemplateCategory = (typeof TEMPLATE_CATEGORIES)[number]["slug"];
