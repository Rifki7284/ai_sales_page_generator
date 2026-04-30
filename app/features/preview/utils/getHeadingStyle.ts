import { TemplateType } from "@/lib";
import { CSSProperties } from "react";

export default function getHeadingStyle(id: TemplateType): CSSProperties {
  switch (id) {
    case "modern":
      return {
        fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)",
        fontWeight: 800,
        letterSpacing: "-0.03em",
        lineHeight: 1.1,
      };
    case "minimal":
      return {
        fontSize: "clamp(1.9rem, 3.8vw, 3.2rem)",
        fontWeight: 300,
        letterSpacing: "-0.02em",
        lineHeight: 1.15,
      };
    case "bold":
      return {
        fontSize: "clamp(2.5rem, 6vw, 5rem)",
        fontWeight: 900,
        letterSpacing: "-0.01em",
        lineHeight: 0.95,
        textTransform: "uppercase",
      };
    case "elegant":
      return {
        fontSize: "clamp(2rem, 3.8vw, 3.4rem)",
        fontWeight: 700,
        letterSpacing: "0.01em",
        lineHeight: 1.2,
      };
    case "startup":
      return {
        fontSize: "clamp(2.2rem, 4.8vw, 4rem)",
        fontWeight: 800,
        letterSpacing: "-0.04em",
        lineHeight: 1.05,
      };
  }
}
