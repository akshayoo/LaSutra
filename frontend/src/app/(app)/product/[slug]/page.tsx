import {Suspense} from "react";
import {Header,Footer} from "@/app/(app)/shared/components/Header";
import {products} from "@/app/(app)/shared/data/products";
import {ProductDetailContent} from "./components/ProductDetailContent";

export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}

export default function ProductPage({params}:{params:Promise<{slug:string}>}){
  return <main><Header/><Suspense fallback={<ProductDetailFallback/>}><ProductDetailContent params={params}/></Suspense><Footer/></main>
}

function ProductDetailFallback(){return <div className="product-detail-fallback" aria-label="Loading product details"><div className="detail-image-placeholder"/><div className="detail-copy-placeholder"><span/><span/><span/><span/><span/></div></div>}
