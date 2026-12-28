import Link from "next/link";
import {ChevronRight,Clock3} from "lucide-react";
import {AboutPageLayout} from "../components/AboutPageLayout";
import {mockData} from "@/data/mockData";
const stories=mockData.about.journal;
export default function LaSutraJournal(){return <AboutPageLayout eyebrow="LA SUTRA JOURNAL" title={<>Good reads for<br/><em>everyday style.</em></>} summary="Style notes, care tips and small stories to make getting dressed feel a little easier."><section className="journal-grid">{stories.map((story,i)=><article key={story.title}><span>{story.category}</span><h2>{story.title}</h2><p>{story.text}</p><div><small><Clock3 size={14}/>{story.time}</small><Link href={i===3?"/shop":"/about/how-we-make-it"} aria-label={`Read ${story.title}`}><ChevronRight size={18}/></Link></div></article>)}</section></AboutPageLayout>}
