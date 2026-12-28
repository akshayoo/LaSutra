"use client";

import {useState,type CSSProperties} from "react";
import { mockData } from "@/data/mockData";

const availableColors = mockData.product.galleryColors;

export function ProductGallery({name,images,tag,currentColor}:{name:string;images:string[];tag?:string;currentColor:string}){
  const [selected,setSelected]=useState(0);
  const [color,setColor]=useState(currentColor);
  const colors=[{name:currentColor,color:availableColors.find(option=>option.name===currentColor)?.color||"#b9b2a5"},...availableColors.filter(option=>option.name!==currentColor).slice(0,3)];
  const current=images[selected];
  return <div className="product-gallery">
    <div className="detail-image" role="img" aria-label={`${name}, product image ${selected+1}`} style={{backgroundImage:`url(https://images.unsplash.com/${current}?auto=format&fit=crop&w=1100&q=90)`}}>
      {tag&&<span className="product-label">{tag}</span>}
    </div>
    {images.length>1&&<div className="product-gallery-thumbnails" role="group" aria-label={`${name} images`}>
      {images.map((image,index)=><button key={`${image}-${index}`} type="button" className={selected===index?"product-gallery-thumb is-selected":"product-gallery-thumb"} aria-label={`View product image ${index+1}`} aria-pressed={selected===index} onClick={()=>setSelected(index)} style={{backgroundImage:`url(https://images.unsplash.com/${image}?auto=format&fit=crop&w=220&q=75)`}}/>)}
    </div>}
    <div className="product-color-options">
      <span>COLOURS AVAILABLE</span>
      <div role="group" aria-label="Available colours">{colors.map(option=><button key={option.name} type="button" className={color===option.name?"product-color-swatch is-selected":"product-color-swatch"} aria-label={option.name} aria-pressed={color===option.name} onClick={()=>setColor(option.name)} style={{"--swatch":option.color} as CSSProperties}/>)}</div>
      <small>{color}</small>
    </div>
  </div>;
}
