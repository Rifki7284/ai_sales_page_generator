import { TemplateColors, TemplateType } from "@/lib";
import { CSSProperties } from "react";

export default function getHeroStyle(
  id: TemplateType,
  colors: TemplateColors,
): CSSProperties {
  const base: CSSProperties = {
    padding: "7rem 0 6rem",
    position: "relative",
    overflow: "hidden",
  };
  switch (id) {
    case "modern":
      return {
        ...base,
        background: `linear-gradient(135deg, ${colors.background} 0%, oklch(0.15 0.15 264) 50%, ${colors.background} 100%)`,
      };
    case "minimal":
      return {
        ...base,
        background: colors.background,
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        padding: "6rem 0 5rem",
      };
    case "bold":
      return {
        ...base,
        background: colors.background,
        borderLeft: `8px solid ${colors.primary}`,
      };
    case "elegant":
      return {
        ...base,
        background: `linear-gradient(180deg, oklch(0.94 0.005 259) 0%, ${colors.background} 100%)`,
      };
    case "startup":
      return {
        ...base,
        background: `radial-gradient(ellipse at 60% 40%, oklch(0.25 0.15 264) 0%, ${colors.background} 70%)`,
      };
  }
}
