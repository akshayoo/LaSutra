"use client";
import {useRouter} from "next/navigation";
import {ArrowLeft} from "lucide-react";

export function BackButton(){
  const router=useRouter();
  return <button className="product-back" type="button" onClick={()=>{
    if(window.history.length>1) router.back();
    else router.push("/shop");
  }}><ArrowLeft size={17} strokeWidth={1.8}/><span>Back</span></button>;
}
