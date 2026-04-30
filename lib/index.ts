export type TemplateType =
  | "modern"
  | "minimal"
  | "bold"
  | "elegant"
  | "startup";

export interface TemplateColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
}

export interface Template {
  id: TemplateType;
  emoji: string;
  name: string;
  description: string;
  preview: string;
  colors: TemplateColors;
}

export interface Feature {
  name: string;
  description: string;
}

export interface Price {
  amount: number;
  currency: string;
  unit: string;
}

export interface CTA {
  button_text: string;
  link: string;
}

export interface LandingContent {
  headline: string;
  subheadline: string;
  description: string;
  benefits: string[];
  features: Feature[];
  social_proof: string;
  price: Price;
  unique_selling_point: string;
  cta: CTA;
}
export type StepId = "product" | "details" | "audience" | "pricing" | "review";
export interface Step {
  id: StepId;
  title: string;
  subtitle: string;
}
export const STEPS: Step[] = [
  {
    id: "product",
    title: "Product Info",
    subtitle: "Masukkan nama dan deskripsi produk",
  },
  {
    id: "details",
    title: "Features",
    subtitle: "Tambahkan fitur utama produk",
  },
  {
    id: "audience",
    title: "Target Audience",
    subtitle: "Siapa target market kamu?",
  },
  {
    id: "pricing",
    title: "Pricing",
    subtitle: "Tentukan harga dan USP",
  },
  {
    id: "review",
    title: "Review & Generate",
    subtitle: "Cek kembali sebelum generate",
  },
];
export interface CreateLayoutProps {
  currentStep: StepId;
  completedSteps: Set<StepId>;

  onNavigate: (step: StepId) => void;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;

  isLoading?: boolean;
  isLastStep: boolean;
  isFirstStep: boolean;

  error?: string;

  title: string;
  subtitle: string;

  children: React.ReactNode;
}
