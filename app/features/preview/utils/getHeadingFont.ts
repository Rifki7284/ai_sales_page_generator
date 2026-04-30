import { TemplateType } from "@/lib";

export default function getHeadingFont(id: TemplateType): string {
  switch (id) {
    case "elegant":
      return "'Playfair Display', Georgia, serif";
    case "bold":
      return "'Barlow Condensed', Impact, sans-serif";
    case "minimal":
      return "'DM Sans', sans-serif";
    default:
      return "'Syne', sans-serif";
  }
}
