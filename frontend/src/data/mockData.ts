import data from "./mock-data.json";

export type Product = {
  slug: string;
  name: string;
  category: string;
  department: string;
  fit: string;
  color: string;
  price: number;
  image: string;
  gallery?: string[];
  tag?: string;
  description: string;
  fabric: string;
};

export type Department = "men" | "women" | "new-in" | "deals" | "accessories";
export type AdminRow = Record<string, string>;
export type AdminModule = {
  title: string;
  subtitle: string;
  create: string;
  columns: string[];
  rows: AdminRow[];
  filters: string[];
};

export const mockData = data;
export const products = data.catalog.products as Product[];
export const categoryImages = data.catalog.categoryImages as Record<string, string[]>;
export const departments = data.catalog.departments as Record<Department, {
  title: string;
  intro: string;
  categories: { label: string; slug: string }[];
  hero: { image: string; kicker: string; tagline: string } | null;
}>;
export const adminModules = data.admin.modules as Record<string, AdminModule>;
