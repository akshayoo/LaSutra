import styles from "../about.module.css";
import type {ReactNode} from "react";
import Link from "next/link";
import {Footer,Header} from "@/app/(app)/shared/components/Header";

import {mockData} from "@/data/mockData";
const aboutLinks=mockData.about.navigation;
export function AboutPageLayout({eyebrow,title,summary,children}:{eyebrow:string;title:ReactNode;summary:string;children:ReactNode}){
  return <main className={styles.scope}><Header/><nav className="about-subnav" aria-label="About La Sutra">{aboutLinks.map(({label,href})=><Link href={href} key={href}>{label}</Link>)}</nav><section className="about-subpage-hero"><span className="kicker dark-kicker">{eyebrow}</span><h1>{title}</h1><p>{summary}</p></section><div className="about-subpage-content">{children}</div><Footer/></main>
}
