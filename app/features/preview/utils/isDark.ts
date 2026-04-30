import { TemplateType } from "@/lib";

export default function isDark(id: TemplateType) {
  return id === "modern" || id === "startup";
}
