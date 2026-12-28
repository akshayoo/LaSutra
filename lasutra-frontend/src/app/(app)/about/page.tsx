import styles from "./about.module.css";
import Link from "next/link";
import {ChevronRight} from "lucide-react";
import {Footer,Header} from "@/app/(app)/shared/components/Header";
import {mockData} from "@/data/mockData";
const pages=mockData.about.pages;
export default function About(){return <main className={styles.scope}><Header/><section className="about-hero"><span className="kicker dark-kicker">A LITTLE ABOUT OUR THING</span><h1>Clothes for<br/><em>being you.</em></h1><p>Less dressing for the occasion. More dressing for the feeling.</p></section><section className="about-overview"><div className="about-overview-heading"><span className="kicker dark-kicker">GET TO KNOW US</span><h2>Start wherever<br/>you like.</h2></div><div className="about-route-grid">{pages.map(page=><Link className="about-route-card" href={page.href} key={page.href}><span>{page.number} / {page.label}</span><h3>{page.title}</h3><p>{page.copy}</p><b>Explore <ChevronRight size={17}/></b></Link>)}</div></section><section className="values"><article><b>01</b><h3>Real-life fits</h3><p>Room to move, sit, dance and get another snack.</p></article><article><b>02</b><h3>Feel-good fabric</h3><p>Thoughtful materials that get softer with your story.</p></article><article><b>03</b><h3>Made close to home</h3><p>Designed here and made with care in India.</p></article></section><Footer/></main>}
