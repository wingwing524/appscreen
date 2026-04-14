export const GOOGLE_FONTS = [
  { name: "Inter", value: "Inter, sans-serif", category: "sans-serif" },
  { name: "Poppins", value: "Poppins, sans-serif", category: "sans-serif" },
  { name: "Montserrat", value: "Montserrat, sans-serif", category: "sans-serif" },
  { name: "Raleway", value: "Raleway, sans-serif", category: "sans-serif" },
  { name: "DM Sans", value: "DM Sans, sans-serif", category: "sans-serif" },
  { name: "Space Grotesk", value: "Space Grotesk, sans-serif", category: "sans-serif" },
  { name: "Plus Jakarta Sans", value: "Plus Jakarta Sans, sans-serif", category: "sans-serif" },
  { name: "Nunito", value: "Nunito, sans-serif", category: "sans-serif" },
  { name: "Outfit", value: "Outfit, sans-serif", category: "sans-serif" },
  { name: "Figtree", value: "Figtree, sans-serif", category: "sans-serif" },
  { name: "Sora", value: "Sora, sans-serif", category: "sans-serif" },
  { name: "Manrope", value: "Manrope, sans-serif", category: "sans-serif" },
  { name: "Playfair Display", value: "Playfair Display, serif", category: "serif" },
  { name: "Lora", value: "Lora, serif", category: "serif" },
  { name: "Merriweather", value: "Merriweather, serif", category: "serif" },
  { name: "Crimson Text", value: "Crimson Text, serif", category: "serif" },
  { name: "Source Serif 4", value: "Source Serif 4, serif", category: "serif" },
  { name: "JetBrains Mono", value: "JetBrains Mono, monospace", category: "monospace" },
  { name: "Fira Code", value: "Fira Code, monospace", category: "monospace" },
  { name: "IBM Plex Mono", value: "IBM Plex Mono, monospace", category: "monospace" },
] as const;

export function getGoogleFontsUrl(): string {
  const families = GOOGLE_FONTS.map(
    (f) => f.name.replace(/ /g, "+") + ":wght@100;200;300;400;500;600;700;800;900"
  ).join("&family=");
  return `https://fonts.googleapis.com/css2?family=${families}&display=swap`;
}
