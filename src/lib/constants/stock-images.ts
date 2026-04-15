export interface StockImage {
  id: string;
  name: string;
  category: "social-proof" | "icons" | "illustrations" | "badges" | "people";
  thumbnailUrl: string;
}

export const STOCK_IMAGE_CATEGORIES = [
  { id: "social-proof", label: "Social Proof" },
  { id: "icons", label: "Icons" },
  { id: "illustrations", label: "Illustrations" },
  { id: "badges", label: "Badges" },
  { id: "people", label: "People" },
] as const;

function placeholderSvg(
  bgColor: string,
  label: string,
  emoji: string
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="12" fill="${bgColor}"/><text x="60" y="52" text-anchor="middle" font-size="36">${emoji}</text><text x="60" y="82" text-anchor="middle" font-size="11" fill="white" font-family="sans-serif">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function socialProofSvg(content: string): string {
  return `data:image/svg+xml,${encodeURIComponent(content)}`;
}

export const STOCK_IMAGES: StockImage[] = [
  // ── Social Proof ──────────────────────────────────────────
  {
    id: "sp-star-rating-48",
    name: "4.8 Star Rating",
    category: "social-proof",
    thumbnailUrl: socialProofSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60"><rect width="200" height="60" rx="30" fill="#FFF" stroke="#E5E7EB" stroke-width="2"/><text x="42" y="38" font-size="22" font-weight="bold" font-family="sans-serif" fill="#1a1a1a">4.8</text><g fill="#FBBF24">${[0,1,2,3].map(i=>`<polygon points="${82+i*22},20 ${86+i*22},32 ${98+i*22},32 ${88+i*22},40 ${92+i*22},52 ${82+i*22},44 ${72+i*22},52 ${76+i*22},40 ${66+i*22},32 ${78+i*22},32" />`).join("")}</g><polygon points="170,20 174,32 186,32 176,40 180,52 170,44 160,52 164,40 154,32 166,32" fill="#E5E7EB"/></svg>`
    ),
  },
  {
    id: "sp-star-rating-49",
    name: "4.9 Star Rating",
    category: "social-proof",
    thumbnailUrl: socialProofSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60"><rect width="200" height="60" rx="30" fill="#1a1a1a"/><text x="42" y="38" font-size="22" font-weight="bold" font-family="sans-serif" fill="white">4.9</text><g fill="#FBBF24">${[0,1,2,3,4].map(i=>`<polygon points="${82+i*22},20 ${86+i*22},32 ${98+i*22},32 ${88+i*22},40 ${92+i*22},52 ${82+i*22},44 ${72+i*22},52 ${76+i*22},40 ${66+i*22},32 ${78+i*22},32" />`).join("")}</g></svg>`
    ),
  },
  {
    id: "sp-downloads-1m",
    name: "1M+ Downloads",
    category: "social-proof",
    thumbnailUrl: socialProofSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 50"><rect width="200" height="50" rx="25" fill="#EEF2FF"/><text x="100" y="33" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#4F46E5">1M+ Downloads</text></svg>`
    ),
  },
  {
    id: "sp-app-of-the-day",
    name: "App of the Day",
    category: "social-proof",
    thumbnailUrl: socialProofSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60"><rect width="200" height="60" rx="12" fill="#1a1a1a"/><text x="100" y="25" text-anchor="middle" font-size="10" font-family="sans-serif" fill="#999" text-transform="uppercase" letter-spacing="2">Apple</text><text x="100" y="45" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="white">App of the Day</text></svg>`
    ),
  },
  {
    id: "sp-editors-choice",
    name: "Editor's Choice",
    category: "social-proof",
    thumbnailUrl: socialProofSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60"><rect width="200" height="60" rx="12" fill="#059669"/><text x="100" y="25" text-anchor="middle" font-size="10" font-family="sans-serif" fill="#A7F3D0" letter-spacing="1">GOOGLE PLAY</text><text x="100" y="45" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="white">Editor's Choice</text></svg>`
    ),
  },
  {
    id: "sp-users-count",
    name: "10K+ Users",
    category: "social-proof",
    thumbnailUrl: socialProofSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 50"><rect width="180" height="50" rx="25" fill="#FFF" stroke="#E5E7EB" stroke-width="2"/><text x="90" y="33" text-anchor="middle" font-size="15" font-weight="600" font-family="sans-serif" fill="#333">10,000+ Happy Users</text></svg>`
    ),
  },

  // ── Icons ───────────────────────────────────────────────
  {
    id: "icon-settings",
    name: "Settings",
    category: "icons",
    thumbnailUrl: placeholderSvg("#4F46E5", "Settings", "\u2699\uFE0F"),
  },
  {
    id: "icon-notification",
    name: "Notification",
    category: "icons",
    thumbnailUrl: placeholderSvg("#4F46E5", "Notification", "\uD83D\uDD14"),
  },
  {
    id: "icon-search",
    name: "Search",
    category: "icons",
    thumbnailUrl: placeholderSvg("#4F46E5", "Search", "\uD83D\uDD0D"),
  },
  {
    id: "icon-home",
    name: "Home",
    category: "icons",
    thumbnailUrl: placeholderSvg("#4F46E5", "Home", "\uD83C\uDFE0"),
  },
  {
    id: "icon-profile",
    name: "Profile",
    category: "icons",
    thumbnailUrl: placeholderSvg("#4F46E5", "Profile", "\uD83D\uDC64"),
  },

  // ── Illustrations ───────────────────────────────────────
  {
    id: "illust-rocket",
    name: "Rocket Launch",
    category: "illustrations",
    thumbnailUrl: placeholderSvg("#059669", "Rocket", "\uD83D\uDE80"),
  },
  {
    id: "illust-chart",
    name: "Growth Chart",
    category: "illustrations",
    thumbnailUrl: placeholderSvg("#059669", "Chart", "\uD83D\uDCC8"),
  },
  {
    id: "illust-globe",
    name: "Globe",
    category: "illustrations",
    thumbnailUrl: placeholderSvg("#059669", "Globe", "\uD83C\uDF0D"),
  },
  {
    id: "illust-lightbulb",
    name: "Lightbulb",
    category: "illustrations",
    thumbnailUrl: placeholderSvg("#059669", "Idea", "\uD83D\uDCA1"),
  },
  {
    id: "illust-target",
    name: "Target",
    category: "illustrations",
    thumbnailUrl: placeholderSvg("#059669", "Target", "\uD83C\uDFAF"),
  },

  // ── Badges ──────────────────────────────────────────────
  {
    id: "badge-new",
    name: "New Badge",
    category: "badges",
    thumbnailUrl: placeholderSvg("#DC2626", "NEW", "\uD83C\uDD95"),
  },
  {
    id: "badge-sale",
    name: "Sale Badge",
    category: "badges",
    thumbnailUrl: placeholderSvg("#DC2626", "SALE", "\uD83C\uDFF7\uFE0F"),
  },
  {
    id: "badge-top",
    name: "Top Rated",
    category: "badges",
    thumbnailUrl: placeholderSvg("#DC2626", "TOP", "\uD83C\uDFC6"),
  },
  {
    id: "badge-verified",
    name: "Verified",
    category: "badges",
    thumbnailUrl: placeholderSvg("#DC2626", "Verified", "\u2705"),
  },

  // ── People ──────────────────────────────────────────────
  {
    id: "people-woman",
    name: "Woman",
    category: "people",
    thumbnailUrl: placeholderSvg("#7C3AED", "Woman", "\uD83D\uDC69"),
  },
  {
    id: "people-man",
    name: "Man",
    category: "people",
    thumbnailUrl: placeholderSvg("#7C3AED", "Man", "\uD83D\uDC68"),
  },
  {
    id: "people-team",
    name: "Team",
    category: "people",
    thumbnailUrl: placeholderSvg("#7C3AED", "Team", "\uD83D\uDC65"),
  },
  {
    id: "people-waving",
    name: "Waving",
    category: "people",
    thumbnailUrl: placeholderSvg("#7C3AED", "Wave", "\uD83D\uDC4B"),
  },
  {
    id: "people-laptop",
    name: "Working",
    category: "people",
    thumbnailUrl: placeholderSvg("#7C3AED", "Working", "\uD83D\uDCBB"),
  },
  {
    id: "people-phone",
    name: "On Phone",
    category: "people",
    thumbnailUrl: placeholderSvg("#7C3AED", "Phone", "\uD83D\uDCF1"),
  },
];
