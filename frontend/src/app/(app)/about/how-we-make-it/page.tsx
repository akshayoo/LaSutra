import Link from "next/link";
import {ChevronRight} from "lucide-react";
import {AboutPageLayout} from "../components/AboutPageLayout";
import {mockData} from "@/data/mockData";
const steps=mockData.about.steps;
export default function HowWeMakeIt(){return <AboutPageLayout eyebrow="HOW WE MAKE IT" title={<>Thought through.<br/><em>Made with care.</em></>} summary="A good piece starts with a good feel. Here is what goes into the fabrics, fits and finishes we choose."><section className="about-process-grid">{steps.map(step=><article key={step.num}><span>{step.num}</span><h2>{step.title}</h2><p>{step.text}</p></article>)}</section><section className="about-material-note"><div><span className="kicker dark-kicker">MATERIALS WE LOVE</span><h2>Soft fabrics.<br/>Easy days.</h2></div><p>From cotton poplin to soft jersey, we look for materials that feel good against the skin and work hard in a real wardrobe. We share the fabric details on every product page so you know what you are bringing home.</p></section><Link className="cta cta-dark" href="/shop">Explore the collection <ChevronRight size={16}/></Link></AboutPageLayout>}
