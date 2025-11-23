export interface ScenarioItem {
  id: string;
  imageUrl: string;
  description: string;
  tagline: string;
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  items: ScenarioItem[];
}