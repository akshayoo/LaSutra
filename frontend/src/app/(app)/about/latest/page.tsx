import Link from "next/link";
import {ChevronRight} from "lucide-react";
import {AboutPageLayout} from "../components/AboutPageLayout";
import {mockData} from "@/data/mockData";
const updates=mockData.about.latest;
export default function TheLatest(){return <AboutPageLayout eyebrow="THE LATEST" title={<>Fresh from<br/><em>the studio.</em></>} summary="The newest pieces, current favourites and little updates from the La Sutra team."><section className="about-latest-grid">{updates.map((item,i)=><article key={item.label} className={`about-latest-card tone-${i+1}`}><span>{item.label}</span><div><h2>{item.title}</h2><p>{item.text}</p><Link href={item.href}>{item.link} <ChevronRight size={16}/></Link></div></article>)}</section></AboutPageLayout>}
