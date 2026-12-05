export type Tool = {
  id: string;
  name: string;
  url: string;
  icon: string;
  summary: string;
  good: readonly string[];
  mind: readonly string[];
};

export type Faq = { question: string; answer: string };
