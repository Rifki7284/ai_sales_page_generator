import { TemplateType } from "@/lib";
import { CSSProperties } from "react";

export default function getIconStyle(
  id: TemplateType,
  accent: string,
): CSSProperties {
  return {
    width: 28,
    height: 28,
    flexShrink: 0,
    background: accent,
    borderRadius: id === "bold" ? 0 : id === "startup" ? 8 : "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "0.8rem",
    fontWeight: 800,
  };
}
