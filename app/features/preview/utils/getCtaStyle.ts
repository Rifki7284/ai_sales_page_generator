import { TemplateColors, TemplateType } from "@/lib";
import { CSSProperties } from "react";

export default function getCtaStyle(
  id: TemplateType,
  colors: TemplateColors,
): CSSProperties {
  const base: CSSProperties = {
    display: "inline-block",
    color: "#fff",
    textDecoration: "none",
    cursor: "pointer",
    border: "none",
    transition: "opacity 0.2s, transform 0.2s",
  };
  switch (id) {
    case "modern":
      return {
        ...base,
        background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
        borderRadius: "50px",
        padding: "1rem 2.5rem",
        fontSize: "1.05rem",
        fontWeight: 600,
        letterSpacing: "0.02em",
      };
    case "minimal":
      return {
        ...base,
        background: colors.accent,
        borderRadius: "4px",
        padding: "0.9rem 2.2rem",
        fontSize: "0.95rem",
        fontWeight: 500,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
      };
    case "bold":
      return {
        ...base,
        background: colors.accent,
        borderRadius: "0",
        padding: "1.1rem 3rem",
        fontSize: "1.1rem",
        fontWeight: 700,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        transform: "skewX(-4deg)",
      };
    case "elegant":
      return {
        ...base,
        background: "transparent",
        border: `1.5px solid ${colors.accent}`,
        color: colors.accent,
        borderRadius: "2px",
        padding: "1rem 2.8rem",
        fontSize: "0.95rem",
        fontWeight: 400,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
      };
    case "startup":
      return {
        ...base,
        background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
        borderRadius: "12px",
        padding: "1rem 2.5rem",
        fontSize: "1rem",
        fontWeight: 600,
      };
  }
}
