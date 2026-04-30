import { TemplateColors, TemplateType } from "@/lib";
import { CSSProperties } from "react";
import isDark from "./isDark";

export default function getCardStyle(
  id: TemplateType,
  colors: TemplateColors,
): CSSProperties {
  const dark = isDark(id);
  const cardBg = dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)";
  const cardBorder = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  switch (id) {
    case "modern":
      return {
        borderRadius: "16px",
        border: `1px solid ${cardBorder}`,
        background: cardBg,
        padding: "2rem",
      };
    case "minimal":
      return {
        borderTop: `2px solid ${colors.accent}`,
        padding: "2rem 0",
        background: "transparent",
      };
    case "bold":
      return {
        border: `3px solid ${colors.primary}`,
        borderRadius: "0",
        padding: "1.8rem",
        background: "white",
      };
    case "elegant":
      return {
        border: "1px solid oklch(0.85 0.04 259)",
        borderRadius: "4px",
        padding: "2.5rem",
        background: "white",
      };
    case "startup":
      return {
        borderRadius: "20px",
        border: `1px solid ${cardBorder}`,
        background: cardBg,
        padding: "2rem",
      };
  }
}
