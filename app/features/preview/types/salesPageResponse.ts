import { TemplateType } from "@/lib";
import { GeneratedContent } from "./generatedContent";
import { InputData } from "./inputData";

export interface SalesPage {
  id: number;
  user_id: number;
  product_name: string;
  input_data: InputData;
  generated_content: GeneratedContent;
  template: TemplateType;
  created_at: string;
  updated_at: string;
}
export interface SalesPageResponse {
  message: string;
  data: SalesPage;
}
