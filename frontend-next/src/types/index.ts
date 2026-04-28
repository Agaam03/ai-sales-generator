export interface SalesPage {
  id?: string;
  userId: string;
  productName: string;
  inputData: SalesPageInput;
  generatedOutput: string;
  referenceImage?: string;
  templateUsed?: string;
  createdAt: number;
}

export interface SalesPageInput {
  productName: string;
  description: string;
  features?: string;
  audience: string;
  tone: string;
  price?: string;
  referenceImage?: string;
  templatePrompt?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  prompt: string;
  icon: string;
  color: string;
  gif?: string;
}
