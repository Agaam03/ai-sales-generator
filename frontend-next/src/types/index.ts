export interface SalesPage {
  id?: string;
  userId: string;
  productName: string;
  inputData: SalesPageInput;
  generatedOutput: string;
  referenceImage?: string;
  templateUsed?: string;
  /** Stores the edited component TSX code per section */
  componentOverrides?: {
    hero?: string;
    navbar?: string;
    section?: string;
    footer?: string;
  };
  createdAt: number;
}

export interface SalesPageInput {
  productName: string;
  description: string;
  features?: string;
  usp?: string;
  audience: string;
  tone: string;
  price?: string;
  referenceImage?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  gif?: string;
  componentId: string; // maps to folder name under src/components/template/
}

// JSON contract between AI and templates
export interface StructuredSalesData {
  brandName: string;
  headline: string;
  subHeadline: string;
  description: string;
  benefits: string[];
  features: { title: string; description: string }[];
  socialProof: { quote: string; author: string; role: string }[];
  pricing: {
    plan: string;
    price: string;
    period?: string;
    features: string[];
  };
  cta: string;
  navLinks: string[];
  heroImage?: string;
  usp?: string;
}
