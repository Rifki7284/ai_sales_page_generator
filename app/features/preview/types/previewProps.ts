import { TemplateType } from "@/lib";
import { GeneratedContent } from "./generatedContent";
import { SalesPage } from "./salesPageResponse";

export interface PreviewProps {
  templateId: TemplateType;
  content: SalesPage;
}
