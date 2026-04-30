import { TemplateType } from "@/lib";
import isDark from "./isDark";
import { CSSProperties } from "react";

export default function getProofStyle(id: TemplateType): CSSProperties {
  const dark = isDark(id);
  const cardBorder = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const base: React.CSSProperties = {
    padding: "5rem 0",
    borderTop: `1px solid ${cardBorder}`,
    borderBottom: `1px solid ${cardBorder}`,
  };
  switch (id) {
    case "modern":
    case "startup":
      return {
        ...base,
        background:
          "linear-gradient(135deg, oklch(0.15 0.1 264) 0%, oklch(0.1 0.05 264) 100%)",
      };
    case "elegant":
      return { ...base, background: "oklch(0.96 0.005 259)" };
    default:
      return {
        ...base,
        background: dark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.03)",
      };
  }
}
