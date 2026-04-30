import { Template, TemplateType } from ".";

export const TEMPLATES: Record<TemplateType, Template> = {
  modern: {
    id: "modern",
    name: "Modern & Bold",
    emoji: "🚀",
    description:
      "Clean, contemporary design with vibrant gradients and bold typography",
    preview:
      "Modern with blue-purple gradients, large hero section, modern fonts",
    colors: {
      primary: "oklch(0.6 0.23 264)",
      secondary: "oklch(0.65 0.21 268)",
      accent: "oklch(0.58 0.205 264.6)",
      background: "oklch(0.09 0 0)",
    },
  },
  minimal: {
    id: "minimal",
    name: "Minimal & Clean",
    emoji: "🧘",
    description:
      "Minimalist design with plenty of whitespace and subtle accents",
    preview: "Minimal white space, one accent color, sans-serif typography",
    colors: {
      primary: "oklch(0.15 0 0)",
      secondary: "oklch(0.85 0 0)",
      accent: "oklch(0.53 0.209 273.1)",
      background: "oklch(0.98 0.001 0)",
    },
  },
  bold: {
    id: "bold",
    name: "Bold & Energetic",
    emoji: "🔥",
    description: "High-contrast design with vibrant colors and dynamic layouts",
    preview: "Bold typography, high contrast, dynamic grid layout",
    colors: {
      primary: "oklch(0.53 0.209 273.1)",
      secondary: "oklch(0.65 0.21 268)",
      accent: "oklch(0.62 0.25 27)",
      background: "oklch(0.95 0 0)",
    },
  },
  elegant: {
    id: "elegant",
    name: "Elegant & Luxury",
    emoji: "💎",
    description:
      "Premium aesthetic with sophisticated color palette and elegant spacing",
    preview: "Serif fonts, luxury colors, elegant spacing and layout",
    colors: {
      primary: "oklch(0.25 0 0)",
      secondary: "oklch(0.85 0 0)",
      accent: "oklch(0.52 0.2 259.5)",
      background: "oklch(0.98 0.001 0)",
    },
  },
  startup: {
    id: "startup",
    name: "Startup & Tech",
    emoji: "💡",
    description:
      "Modern tech startup style with energetic colors and innovative layout",
    preview:
      "Tech colors, rounded elements, modern sans-serif, playful spacing",
    colors: {
      primary: "oklch(0.6 0.23 264)",
      secondary: "oklch(0.48 0.21 250)",
      accent: "oklch(0.7 0.2 300)",
      background: "oklch(0.12 0 0)",
    },
  },
};
