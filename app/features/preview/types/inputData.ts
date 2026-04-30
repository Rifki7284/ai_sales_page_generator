import { TemplateType } from "@/lib";

export interface InputData {
  name: string;
  description: string;
  features: string[];
  target_audience: string;
  template: TemplateType;
  price: string;
  usp: string;
}
