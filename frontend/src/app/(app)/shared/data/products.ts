export type { Product } from "@/data/mockData";
export { products, categoryImages } from "@/data/mockData";

import { departments, products } from "@/data/mockData";

export const catalogCategories = Object.fromEntries(
  Object.entries(departments)
    .filter(([key]) => key === "men" || key === "women" || key === "accessories")
    .map(([key, department]) => [key, department.categories.map((category) => category.slug)]),
);

export const productsForDepartment = (department: string) =>
  products.filter((product) => product.department === department);
