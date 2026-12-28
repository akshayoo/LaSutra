"use client";
import {useRef} from "react";
import Link from "next/link";
import {ArrowLeft,ArrowRight} from "lucide-react";
import {ProductGrid} from "@/app/(app)/shared/components/ProductGrid";
import type {Product} from "@/app/(app)/shared/data/products";

export function RelatedProducts({items}:{items:Product[]}){
  const track=useRef<HTMLDivElement>(null);
  const move=(direction:number)=>track.current?.scrollBy({left:direction*track.current.clientWidth*.78,behavior:"smooth"});
  return <section className="collection product-recommendations" aria-label="Similar styles">
    <div className="related-heading"><div><span className="kicker dark-kicker">KEEP THE GOOD FITS COMING</span><h2>More your kind of style.</h2><p>Good fits that go with the one you just found.</p></div>
      <div className="related-actions"><Link href="/shop" className="underlink">Shop everything</Link><div className="related-controls"><button type="button" onClick={()=>move(-1)} aria-label="Previous styles"><ArrowLeft size={18}/></button><button type="button" onClick={()=>move(1)} aria-label="Next styles"><ArrowRight size={18}/></button></div></div>
    </div>
    <div className="related-viewport" ref={track} role="region" aria-label="Similar products" tabIndex={0}><ProductGrid items={items}/></div>
  </section>;
}
