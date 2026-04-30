export interface Feature {
  name: string;
  description: string;
}

export interface GeneratedContent {
  headline: string;
  description: string;
  features: Feature[];
  price: { amount: number; currency: string; unit: string };
}

export interface PageItem {
  id: number;
  product_name: string;
  template: string;
  created_at: string;
  input_data: {
    target_audience: string;
  };
  generated_content: GeneratedContent;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  page: number | null;
  active: boolean;
}

export interface PagesResponse {
  current_page: number;
  data: PageItem[];
  last_page: number;
  next_page_url: string | null;
  prev_page_url: string | null;
  total: number;
  links: PaginationLink[];
}
