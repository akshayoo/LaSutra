"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Eye, Heart, HeartHandshake } from "lucide-react";
import type { Product } from "@/app/(app)/shared/data/products";

function swatchFor(color: string) {
  const value = color.toLowerCase();
  if (/red|tomato|cherry|poppy/.test(value)) return "#c8553d";
  if (/blue|ocean|cobalt|midnight/.test(value)) return "#829aaf";
  if (/green|olive|moss|sage/.test(value)) return "#87927d";
  if (/pink|lilac|peach/.test(value)) return "#c7a6b5";
  if (/black|charcoal/.test(value)) return "#45464a";
  if (/white|cream|ecru|cloud/.test(value)) return "#eeece6";
  return "#c9c2b8";
}

export function ProductGrid({ items, columns = 3 }: { items: Product[]; columns?: 2 | 3 | 4 }) {
  const [saved, setSaved] = useState<string[]>([]);

  return <div className={`products products-grid-${columns}`}>
    {items.map((product) => <article className="product" key={product.slug}>
      <div className="product-media">
        <Link href={`/product/${product.slug}`} className="product-photo" aria-label={`View ${product.name}`}>
          <Image className="product-photo-main" src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=1100&q=85`} alt={product.name} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 50vw, 33vw" unoptimized />
          {product.gallery?.[1] && <Image className="product-photo-alt" src={`https://images.unsplash.com/${product.gallery[1]}?auto=format&fit=crop&w=1100&q=85`} alt="" aria-hidden="true" fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 50vw, 33vw" unoptimized />}
          {product.tag && <span className="product-label">{product.tag}</span>}
          <span className="product-sizes" aria-hidden="true">{(product.fit === "One size" ? ["ONE SIZE"] : ["S", "M", "L", "XL"]).map((size) => <i key={size}>{size}</i>)}</span>
        </Link>
        <button className={saved.includes(product.slug) ? "heart heart-saved" : "heart"} aria-label={saved.includes(product.slug) ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} aria-pressed={saved.includes(product.slug)} onClick={() => setSaved((current) => current.includes(product.slug) ? current.filter((slug) => slug !== product.slug) : [...current, product.slug])}>
          {saved.includes(product.slug) ? <HeartHandshake size={18} /> : <Heart size={18} />}
        </button>
        <Link href={`/product/${product.slug}`} className="quick-add" aria-label={`Quick view ${product.name}`}><Eye size={19} strokeWidth={2} /></Link>
      </div>
      <div className="product-meta">
        <div><Link href={`/product/${product.slug}`}><h3>{product.name}</h3></Link><p>{product.fit} fit · {product.color}</p><span className="product-swatch" aria-hidden="true" title={`Colour: ${product.color}`} style={{ backgroundColor: swatchFor(product.color) }} /></div>
        <span>₹{product.price.toLocaleString("en-IN")}</span>
      </div>
    </article>)}
  </div>;
}
