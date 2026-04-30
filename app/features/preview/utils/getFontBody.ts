import { TemplateType } from "@/lib";

export default function getBodyFont(id: TemplateType): string {
  switch (id) {
    case "elegant":
      return "'Lato', sans-serif";
    case "bold":
      return "'Barlow', sans-serif";
    case "minimal":
      return "'DM Sans', sans-serif";
    default:
      return "'Manrope', sans-serif";
  }
}
