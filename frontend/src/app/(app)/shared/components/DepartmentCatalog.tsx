"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Grid2X2, Grid3X3, SlidersHorizontal, X } from "lucide-react";
import { ProductGrid } from "./ProductGrid";
import { SortMenu } from "./SortMenu";
import type { Product } from "../data/products";
import { mockData } from "@/data/mockData";

type CategoryLink = { label: string; slug: string };

export function DepartmentCatalog({
  department,
  categories,
  category,
  items,
}: {
  department: string;
  categories: CategoryLink[];
  category: string;
  items: Product[];
}) {
  const [fits, setFits] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [price, setPrice] = useState("");
  const [sort, setSort] = useState("featured");
  const [columns, setColumns] = useState<2 | 3>(3);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const availableFits = [...new Set(items.map((item) => item.fit))];
  const availableColors = [...new Set(items.map((item) => item.color))];

  const visible = useMemo(() => {
    const filtered = items.filter((item) => {
      const fitMatch = fits.length === 0 || fits.includes(item.fit);
      const colorMatch = colors.length === 0 || colors.includes(item.color);
      const selectedRange = mockData.catalog.priceRanges.find((range) => range.value === price);
      const priceMatch = !selectedRange
        || ((selectedRange.min === null || item.price >= selectedRange.min)
          && (selectedRange.max === null || item.price <= selectedRange.max));
      return fitMatch && colorMatch && priceMatch;
    });
    if (sort === "new") filtered.sort((a, b) => Number(Boolean(b.tag)) - Number(Boolean(a.tag)));
    if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [items, fits, colors, price, sort]);

  const toggle = (value: string, selected: string[], update: (next: string[]) => void) => {
    update(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  };
  const clear = () => { setFits([]); setColors([]); setPrice(""); };
  const activeFilters = fits.length + colors.length + Number(Boolean(price));

  return (
    <>
      <nav className="department-category-nav" aria-label={`${department} collections`}>
        <Link
          className={`department-category-nav-link${category ? "" : " is-current"}`}
          href={`/${department}`}
          aria-current={!category ? "page" : undefined}
        >
          All
        </Link>
        {categories.map((item) => (
          <Link
            className={`department-category-nav-link${item.slug === category ? " is-current" : ""}`}
            href={`/${department}?category=${encodeURIComponent(item.slug)}`}
            key={item.slug}
            aria-current={item.slug === category ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="shop-layout department-results-layout">
      <aside className={`filter-panel department-filter-panel${mobileFiltersOpen ? " is-mobile-open" : ""}`} aria-label="Filter products">
        <div className="department-filter-heading">
          <h2><SlidersHorizontal size={16} /> Filters</h2>
          {activeFilters > 0 && <button type="button" onClick={clear}>Clear all</button>}
        </div>
        <details className="department-filter-group" open>
          <summary>Price <ChevronDown size={15} /></summary>
          <div className="department-filter-options">
            {[["under-1000", "Under ₹1,000"], ["1000-2000", "₹1,000 to ₹2,000"], ["over-2000", "Over ₹2,000"]].map(([value, label]) => (
              <label key={value}><input type="radio" name="price-range" checked={price === value} onChange={() => setPrice(price === value ? "" : value)} /><span>{label}</span></label>
            ))}
          </div>
        </details>
        <details className="department-filter-group" open>
          <summary>Fit <ChevronDown size={15} /></summary>
          <div className="department-filter-options">
            {availableFits.map((fit) => <label key={fit}><input type="checkbox" checked={fits.includes(fit)} onChange={() => toggle(fit, fits, setFits)} /><span>{fit}</span></label>)}
          </div>
        </details>
        <details className="department-filter-group" open>
          <summary>Colour <ChevronDown size={15} /></summary>
          <div className="department-filter-options">
            {availableColors.map((color) => <label key={color}><input type="checkbox" checked={colors.includes(color)} onChange={() => toggle(color, colors, setColors)} /><span>{color}</span></label>)}
          </div>
        </details>
      </aside>
      <section className="catalog department-catalog-results" aria-label={`${category} products`}>
        <div className="catalog-toolbar">
          <span>{visible.length} {visible.length === 1 ? "item" : "items"}</span>
          <div className="catalog-toolbar-actions">
            <button className="mobile-filter-toggle" type="button" aria-expanded={mobileFiltersOpen} onClick={() => setMobileFiltersOpen((open) => !open)}>
              <SlidersHorizontal size={15} /> Filters{activeFilters > 0 ? ` (${activeFilters})` : ""}
            </button>
            <div className="catalog-density" role="group" aria-label="Product grid density">
              <button type="button" aria-label="Show three columns" aria-pressed={columns === 3} className={columns === 3 ? "selected" : ""} onClick={() => setColumns(3)}><Grid3X3 size={16}/></button>
              <button type="button" aria-label="Show two columns" aria-pressed={columns === 2} className={columns === 2 ? "selected" : ""} onClick={() => setColumns(2)}><Grid2X2 size={16}/></button>
            </div>
            <SortMenu onChange={setSort} />
          </div>
        </div>
        {activeFilters > 0 && <div className="active-filter-chips" aria-label="Active filters">
          {fits.map((fit) => <button key={fit} type="button" onClick={() => toggle(fit, fits, setFits)}>{fit}<X size={13}/></button>)}
          {colors.map((color) => <button key={color} type="button" onClick={() => toggle(color, colors, setColors)}>{color}<X size={13}/></button>)}
          {price && <button type="button" onClick={() => setPrice("")}>{mockData.catalog.priceRanges.find((range) => range.value === price)?.label}<X size={13}/></button>}
          <button className="clear-filter-chip" type="button" onClick={clear}>Clear all</button>
        </div>}
        {visible.length ? <ProductGrid items={visible} columns={columns} /> : <div className="empty-category"><h2>No pieces match those filters.</h2><p>Clear a filter to see more of this collection.</p><button className="cta cta-dark" type="button" onClick={clear}>Clear filters</button></div>}
      </section>
      </div>
    </>
  );
}
