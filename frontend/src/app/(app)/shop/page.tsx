"use client";
import styles from "../shared/components/Department.module.css";
import {ChevronRight} from "lucide-react";
import Link from "next/link";

import {Header,Footer} from "@/app/(app)/shared/components/Header";
import {ProductGrid} from "@/app/(app)/shared/components/ProductGrid";
import {SortMenu} from "@/app/(app)/shared/components/SortMenu";
import {products} from "@/app/(app)/shared/data/products";
export default function Shop(){return <main className={styles.scope}><Header/><section className="shop-hero"><span className="kicker dark-kicker">THE LA SUTRA LINE-UP</span><h1>All the good stuff.<em> ✳</em></h1><p>Easy pieces. Great fits. Outfit on repeat.</p><div className="shop-count">{products.length} VERY GOOD REASONS TO GET DRESSED</div></section><div className="shop-layout"><aside className="filter-panel"><b>SHOP CATEGORIES</b>{[["Shirts","/men?category=shirts"],["T-shirts","/men?category=t-shirts"],["Polos","/men?category=polos"],["Tops","/women?category=tops"],["Accessories","/accessories"]].map(([label,href])=><Link href={href} key={href}>{label}<span><ChevronRight size={16}/></span></Link>)}<hr/><b>DEPARTMENTS</b><Link href="/men">Men</Link><Link href="/women">Women</Link><Link href="/accessories">Accessories</Link></aside><section className="catalog"><div className="catalog-toolbar"><span>Showing {products.length} fits for your day</span><SortMenu/></div><ProductGrid items={products}/></section></div><Footer/></main>}
