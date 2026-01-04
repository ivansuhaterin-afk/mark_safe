export interface ServiceItem {
  title: string;
  price: string;
  description: string;
}

export interface Review {
  author: string;
  text: string;
}

export interface ContactFormState {
  name: string;
  phone: string;
  comment: string;
}

export type CalcTier = {
  max: number;
  rate: number | 'fix' | 'individual';
};