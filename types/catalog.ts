export type CategoryId =
  | "indian-classics"
  | "mexican"
  | "asian-fusion"
  | "mediterranean";

export type Diet = "veg" | "non-veg";

export type SpiceLevel = 1 | 2 | 3 | 4;

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: CategoryId;
  description: string;
  story: string;
  price: number;
  image: string;
  gallery: string[];
  diet: Diet;
  spice: SpiceLevel;
  calories: number;
  prepMinutes: number;
  protein: string;
  allergens: string[];
  ingredients: string[];
  tags: string[];
  signature?: boolean;
  bestseller?: boolean;
  available: boolean;
}

export interface BuilderOption {
  id: string;
  name: string;
  description: string;
  price: number;
  diet?: Diet;
}

export interface BuilderStep {
  id: "base" | "protein" | "sauce" | "crunch" | "finish";
  title: string;
  subtitle: string;
  required: boolean;
  maxSelect: number;
  options: BuilderOption[];
}
