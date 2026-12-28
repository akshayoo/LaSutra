import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header, Footer } from "./Header";
import { DepartmentCatalog } from "./DepartmentCatalog";
import { ProductGrid } from "./ProductGrid";
import { categoryImages, departments, products, type Department, type Product } from "@/data/mockData";
import styles from "./Department.module.css";
import homeStyles from "../../../(home)/home.module.css";

function departmentProducts(department: Department): Product[] {
  if (department === "new-in") return products.filter((product) => Boolean(product.tag));
  if (department === "deals") return products.filter((product) => product.price < 2000);
  if (department === "accessories") return products.filter((product) => ["bags", "caps", "socks"].includes(product.category));
  return products.filter((product) => product.department === department);
}

function categoryProducts(items: Product[], slug: string) {
  if (slug === "accessories") return items.filter((product) => ["bags", "caps", "socks"].includes(product.category));
  return items.filter((product) => product.category === slug);
}

export async function DepartmentLanding({
  department,
  searchParams,
}: {
  department: Department;
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const collection = departments[department];
  const query = await searchParams;
  const category = Array.isArray(query.category) ? query.category[0] : query.category;
  const selectedCategory = category ? collection.categories.find((item) => item.slug === category) : undefined;
  if (category && !selectedCategory) notFound();

  const items = departmentProducts(department);
  const hero = collection.hero;
  const selectedItems = selectedCategory ? categoryProducts(items, selectedCategory.slug) : [];
  const categoryTitle = selectedCategory
    ? department === "men" ? `Men’s ${selectedCategory.label}`
      : department === "women" ? `Women’s ${selectedCategory.label}`
          : department === "new-in" ? `New ${selectedCategory.label}`
            : department === "deals" ? `${selectedCategory.label} on offer`
              : selectedCategory.label
    : collection.title;

  return (
    <main className={styles.scope+" "+homeStyles.scope}>
      <Suspense fallback={<div className="storefront-header-fallback" aria-hidden="true" />}>
        <Header />
      </Suspense>
      {selectedCategory ? (
        <>
          <section className={`department-results-heading department-heading-${department}`}>
            <Link className="department-back-link" href={`/${department}`}><ArrowLeft size={16} /> Back to {collection.title}</Link>
            <span className="kicker dark-kicker">THE COLLECTION</span>
            <h1>{categoryTitle}</h1>
            <p>{selectedItems.length} {selectedItems.length === 1 ? "item" : "items"}</p>
          </section>
          <DepartmentCatalog department={department} categories={collection.categories} category={selectedCategory.slug} items={selectedItems} />
        </>
      ) : (
        <section className={`department-browser department-browser-${department}`}>
          {hero ? (
            <section
              className={`department-feature-hero department-feature-hero-${department}`}
              aria-label={`${collection.title} collection`}
            >
              <div className="department-feature-copy">
                <small>{hero.kicker}</small>
                <h1>{collection.title}</h1>
                <strong>{hero.tagline}</strong>
                <p>{collection.intro}</p>
                <Link href={`/${department}?category=${encodeURIComponent(collection.categories[0].slug)}`}>
                  Shop {collection.title} <ArrowUpRight size={17} />
                </Link>
              </div>
              <div
                className="department-feature-photo"
                role="img"
                aria-label={`${collection.title} fashion campaign`}
                style={{ backgroundImage: `url(https://images.unsplash.com/${hero.image}?auto=format&fit=crop&w=1600&q=88)` }}
              />
            </section>
          ) : (
            <header className="department-browser-heading">
              <span className="kicker dark-kicker">THE COLLECTION</span>
              <h1>{collection.title}</h1>
              <p>{collection.intro}</p>
            </header>
          )}
          <nav className="department-category-cards" aria-label={`${collection.title} categories`}>
            {collection.categories.map((item) => {
              const image = categoryImages[item.slug]?.[0] ?? categoryProducts(items, item.slug)[0]?.image
              return (
                <Link
                  className="department-category-card"
                  href={`/${department}?category=${encodeURIComponent(item.slug)}`}
                  key={item.slug}
                  style={image ? { backgroundImage: `url(https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=85)` } : undefined}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          {["men", "women", "accessories"].includes(department) && (
            <>
              <section className={`department-landing-trending home-trending home-trending-${department}`}>
                <div className="home-section-heading">
                  <div><span className="kicker">THE {collection.title.toUpperCase()} EDIT</span><h2>Trending in {collection.title}</h2></div>
                  <Link href={`/${department}?category=${encodeURIComponent(collection.categories[0].slug)}`}>Explore {collection.categories[0].label.toLowerCase()} <ArrowUpRight size={16} /></Link>
                </div>
                <ProductGrid items={(items.filter((product) => product.tag).length >= 4 ? items.filter((product) => product.tag) : items).slice(0, 4)} />
              </section>
              <section className="department-landing-values home-values" aria-label="Shopping benefits">
                <div><span><b>Easy returns</b><small>30 days to decide</small></span></div>
                <div><span><b>Better fabrics</b><small>Made for regular wear</small></span></div>
                <div><span><b>Quick delivery</b><small>Free shipping over ₹2,500</small></span></div>
                <div><span><b>Secure checkout</b><small>Shop with confidence</small></span></div>
              </section>
            </>
          )}
        </section>
      )}
      <Footer />
    </main>
  );
}
