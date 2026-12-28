import styles from "../../../shared/components/ProductDetail.module.css";
import {products} from "@/app/(app)/shared/data/products";
import {ProductActions} from "./ProductActions";
import {Reviews} from "./Reviews";
import {BackButton} from "./BackButton";
import {RelatedProducts} from "./RelatedProducts";
import {ProductGallery} from "./ProductGallery";

export async function ProductDetailContent({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const p=products.find(x=>x.slug===slug)||products[0];
  const similar=products.filter(x=>x.slug!==p.slug).sort((a,b)=>Number(b.category===p.category)+Number(b.department===p.department)-Number(a.category===p.category)-Number(a.department===p.department)).slice(0,10);
  return <div className={styles.scope}>
    <div className="product-back-row"><BackButton/></div>
    <section className="product-detail">
      <ProductGallery name={p.name} images={p.gallery||[p.image]} tag={p.tag||"MADE FOR REPEAT WEAR"} currentColor={p.color}/>
      <div className="detail-copy">
        <span className="kicker dark-kicker">PRODUCT DETAILS</span>
        <h1>{p.name}<em>.</em></h1>
        <p className="detail-sub">{p.fit} fit · {p.color}</p>
        <b className="detail-price">₹{p.price.toLocaleString("en-IN")}</b>
        <p className="detail-description">{p.description}</p>
        <ProductActions price={p.price}/>
        <div className="detail-perks"><p>{p.fabric}</p><p>Free shipping over ₹2,500</p><p>Easy 7-day returns</p></div>
        <details><summary>Fit notes</summary><p>Designed for a relaxed, easy feel. For a closer fit, try one size down.</p></details>
        <details><summary>Fabric & care</summary><p>{p.fabric}. Cold wash with similar colours. Line dry for best results.</p></details>
      </div>
    </section>
    <RelatedProducts items={similar}/>
    <Reviews key={p.slug}/>
  </div>
}
