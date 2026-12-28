import Link from "next/link";
import { Header, Footer } from "@/app/(app)/shared/components/Header";
import { HomeRecommendations } from "@/app/(app)/shared/components/HomeRecommendations";
import { ProductGrid } from "@/app/(app)/shared/components/ProductGrid";
import { products } from "@/app/(app)/shared/data/products";
import { departments, mockData } from "@/data/mockData";
import { ArrowUpRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import styles from "./home.module.css";
import storefrontStyles from "@/app/(app)/shared/components/Storefront.module.css";

const imageUrl = (image?: string) => image ? `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1100&q=85` : undefined;
const men = products.filter((product) => product.department === "men");
const women = products.filter((product) => product.department === "women");
const menHero = imageUrl(men.find((product) => product.category === "shirts")?.image);
const womenHero = imageUrl(women.find((product) => product.category === "shirts")?.image);

function CategoryGrid({ gender, items }: { gender: "men" | "women"; items: typeof products }) {
  const labels = departments[gender].categories.map(({ label, slug }) => [label, slug] as [string, string]);
  return <section className={`home-category-section home-category-${gender}`}>
    <div className="home-section-heading"><div><span className="kicker">SHOP {gender.toUpperCase()}</span><h2>Find your fit.</h2></div><Link href={`/${gender}`}>View all <ArrowUpRight size={16} /></Link></div>
    <div className="home-category-grid">
      {labels.map(([label, slug], index) => {
        const image = items.find((product) => product.category === slug)?.image ?? items[index]?.image;
        return <Link href={`/${gender}?category=${slug}`} key={slug} className="home-category-card" style={{ backgroundImage: imageUrl(image) }}><span><b>{label}</b><ArrowUpRight size={17} /></span></Link>;
      })}
    </div>
  </section>;
}

export default function Home() {
  return <main className={styles.scope + " " + storefrontStyles.scope}>
    <Header />
    <section className="gender-hero" aria-label="Shop La Sutra">
      <Link href="/women" className="gender-hero-panel women-hero" style={{ backgroundImage: womenHero ? `url("${womenHero}")` : undefined }}>
        <span className="gender-hero-copy"><small>THE WOMEN’S EDIT</small><strong>Good days,<br />good clothes.</strong><span className="gender-hero-cta">Shop Women <ArrowUpRight size={17} /></span></span>
      </Link>
      <Link href="/men" className="gender-hero-panel men-hero" style={{ backgroundImage: menHero ? `url("${menHero}")` : undefined }}>
        <span className="gender-hero-copy"><small>THE MEN’S EDIT</small><strong>Made for<br />every day.</strong><span className="gender-hero-cta">Shop Men <ArrowUpRight size={17} /></span></span>
      </Link>
      <div className="gender-hero-wordmark">LA SUTRA<br /><span>MADE TO WEAR OFTEN</span></div>
    </section>

    <HomeRecommendations items={products} />

    <section className="home-trending home-trending-women">
      <div className="home-section-heading"><div><span className="kicker">WOMEN</span><h2>Trending in Women</h2></div><Link href="/women">Shop the edit <ArrowUpRight size={16} /></Link></div>
      <ProductGrid items={women.slice(0, 4)} />
    </section>
    <CategoryGrid gender="women" items={women} />

    <section className="home-trending home-trending-men">
      <div className="home-section-heading"><div><span className="kicker">MEN</span><h2>Trending in Men</h2></div><Link href="/men">Shop the edit <ArrowUpRight size={16} /></Link></div>
      <ProductGrid items={men.slice(0, 4)} />
    </section>
    <CategoryGrid gender="men" items={men} />

    <section className="home-values" aria-label="The La Sutra difference">
      <div><RotateCcw size={19} /><span><b>Easy returns</b><small>30 days to decide</small></span></div>
      <div><ShieldCheck size={19} /><span><b>Better fabrics</b><small>Made for regular wear</small></span></div>
      <div><Truck size={19} /><span><b>Quick delivery</b><small>Free shipping over ₹2,500</small></span></div>
      <div><ShieldCheck size={19} /><span><b>Secure checkout</b><small>Shop with confidence</small></span></div>
    </section>

    <section className="home-reviews">
      <div className="home-section-heading"><div><span className="kicker">KIND WORDS</span><h2>Worn, loved, repeated.</h2></div></div>
      <div className="home-review-grid">
        {mockData.home.testimonials.map((review) => <blockquote key={review.name}><span>★★★★★</span><p>“{review.quote}”</p><footer>— {review.name} <small>Verified customer</small></footer></blockquote>)}
      </div>
    </section>
    <Footer />
  </main>;
}
