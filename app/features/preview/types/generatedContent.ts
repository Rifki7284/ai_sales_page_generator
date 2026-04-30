import { CTA, Price } from "@/lib";
import { FeatureItem } from "./feature";

export interface GeneratedContent {
  headline: string;
  subheadline: string;
  description: string;
  benefits: string[];
  features: FeatureItem[];
  social_proof: string;
  price: Price;
  unique_selling_point: string;
  cta: CTA;
}
