"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import {ArrowLeft,ArrowRight} from "lucide-react";
import {ProductGrid} from "./ProductGrid";
import type {Product} from "../data/products";
import {mockData} from "@/data/mockData";

const categories=mockData.catalog.recommendationFilters;
export function HomeRecommendations({items}:{items:Product[]}){
  const [active,setActive]=useState("new-in");
  const rail=useRef<HTMLDivElement>(null);
  const visible=useMemo(()=>{
    const filtered=active==="new-in"?items.filter(p=>Boolean(p.tag)):active==="deals"?items.filter(p=>p.price<2000):active==="accessories"?items.filter(p=>["bags","caps","socks"].includes(p.category)):items.filter(p=>p.category===active);
    if(active==="new-in"||active==="deals"||filtered.length>=5)return filtered.slice(0,12);
    const related=items.filter(p=>!filtered.some(match=>match.slug===p.slug));
    return [...filtered,...related].slice(0,12);
  },[active,items]);
  useEffect(()=>{rail.current?.scrollTo({left:0,behavior:"smooth"});},[active]);
  function choose(key:string){setActive(key);}
  function slide(direction:number){rail.current?.scrollBy({left:direction*Math.max(rail.current.clientWidth*.78,250),behavior:"smooth"});}
  return <section className="collection home-recommendations" aria-labelledby="home-recommendations-title">
    <div className="section-top"><div><span className="kicker dark-kicker">FROM THE STUDIO</span><h2 id="home-recommendations-title">New in, and worth a look.</h2></div></div>
    <div className="home-recommendation-toolbar"><nav className="home-category-tabs" aria-label="Filter recommendations">{categories.map(category=><button type="button" key={category.key} className={active===category.key?"home-category-tab is-active":"home-category-tab"} aria-pressed={active===category.key} onClick={()=>choose(category.key)}>{category.label}</button>)}</nav><div className="home-carousel-controls"><button type="button" onClick={()=>slide(-1)} aria-label="Previous recommended products"><ArrowLeft size={18}/></button><button type="button" onClick={()=>slide(1)} aria-label="Next recommended products"><ArrowRight size={18}/></button></div></div>
    <div className="home-product-rail" ref={rail} role="region" aria-label={`${categories.find(c=>c.key===active)?.label} recommendations`} tabIndex={0}><ProductGrid items={visible}/></div>
  </section>;
}
