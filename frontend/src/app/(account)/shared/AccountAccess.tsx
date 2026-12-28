"use client";
import type {ReactNode} from "react";
import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";
export default function AccountAccess({children}:{children:ReactNode}){const [ready,setReady]=useState(false);const router=useRouter();useEffect(()=>{const check=()=>{if(localStorage.getItem("lasutra-demo-user")!=="1"){router.replace("/");return}setReady(true)};check();const onAuth=()=>check();window.addEventListener("lasutra-auth-change",onAuth);window.addEventListener("storage",onAuth);return()=>{window.removeEventListener("lasutra-auth-change",onAuth);window.removeEventListener("storage",onAuth)}},[router]);return <div className={ready?"account-access account-access-ready":"account-access"} aria-hidden={!ready}>{children}</div>}
