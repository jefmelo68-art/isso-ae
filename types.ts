
export interface Testimonial {
  id: number;
  name: string;
  age: number;
  role: string;
  timeUsed: string;
  avatar: string;
  text: string;
  rating: number;
  color: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
  items: string[];
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}
