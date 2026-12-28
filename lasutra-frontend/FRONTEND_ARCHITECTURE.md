# La Sutra frontend architecture

## What this project is

This is a Next.js App Router frontend prototype. It has a storefront, customer account pages, and an internal admin preview. The screens use local sample data and browser-only state. There is no API, database, persistent cart, real sign-in, or multi-user synchronization yet.

The existing visual design and page behavior were kept while the sample records were moved into one source file.

## Route and component map

- `src/app/(home)/page.tsx` renders the home page at `/`.
- `src/app/(app)/` contains public storefront routes: `/men`, `/women`, `/accessories`, `/deals`, `/new-in`, `/shop`, `/product/[slug]`, `/bag`, and `/about/...`.
- `src/app/(app)/shared/components/` contains shared storefront UI such as the header/footer, department landing pages, category/product catalog, recommendations, sorting, and product cards.
- `src/app/(account)/account/` contains signed-in customer preview routes such as `/account/orders`, `/account/saved`, `/account/addresses`, `/account/preferences`, `/account/help`, `/account/queries`, and `/account/customer-care`.
- `src/app/(admin)/admin/` contains the admin access page and dashboard modules such as products, categories, inventory, orders, customers, promotions, analytics, reports, reviews, and support.
- Page-specific CSS stays with its page or shared component. `src/app/globals.css` holds site-wide styles and tokens.

Parenthesized folders are Next.js route groups. Their names organize the source tree but do not appear in the URL.

## Sample data flow

`src/data/mock-data.json` is the single local sample-data source. It holds:

- Department definitions, category slugs, category images, and all 170 catalog products.
- Product-page sizes, size measurements, gallery swatches, review entries, rating breakdowns, and review photos.
- Home-page customer quotes.
- Customer demo profile, address, orders, saved items, preferences, help entries, and care contact details.
- Admin module table rows, dashboard metrics, chart values, tasks, badge counts, owner identity, and demo access values.
- About-page navigation and editorial collections.
- Store preview settings such as the free-shipping threshold.

`src/data/mockData.ts` imports that JSON and gives it typed exports for products, departments, and admin modules. It is the TypeScript data boundary for the mock source.

`src/app/(app)/shared/data/products.ts` and `src/app/(admin)/admin/shared/adminData.ts` are small compatibility adapters. They re-export the typed slices needed by existing UI components; they no longer own product or admin records.

A typical catalog flow is:

1. A route such as `/men?category=shirts` is handled by `src/app/(app)/men/page.tsx`.
2. `DepartmentLanding` reads the department and category definitions from the data boundary, then selects products by `department` and `category`.
3. `DepartmentCatalog` renders the category navigation, filters, sorting control, and `ProductGrid`.
4. Product cards link to `/product/[slug]`, where the product detail page finds the same record by its stable `slug`.

The JSON keeps product records normalized: department, category, fit, colour, price, image paths, and product description live on each product. Category pages are derived from those fields instead of keeping separate copies of each listing.

## Replacing the mock source with an API

Keep the UI components focused on rendering. When you add a backend:

1. Define API response types that match the product, category, review, order, and account shapes the UI needs.
2. Add a data-access module (for example, `src/data/storeApi.ts`) that calls your API and maps its response to those UI types.
3. Replace the JSON-backed functions/exports at the data boundary with API-backed functions. Load catalog and detail data in the App Router server pages, then pass the resulting records to client components for filters, menus, galleries, and interactions.
4. Put user-specific reads and writes behind authenticated API routes or server actions. The browser should never connect directly to the database or receive database credentials.
5. Move cart, wishlist, preferences, review votes, and admin edits from local component state/browser storage to authenticated server requests. Add loading, empty, validation, and error states for those requests.

Do not ship the current mock file as live catalog data. The demo admin email/password in the JSON are public preview credentials, not authentication. Replace the admin access flow with server-side identity and role checks before using it for real employees.

## Current prototype limits

The JSON is a convenient seed/preview source; it does not provide database transactions, inventory consistency, caching, authorization, or concurrent updates. The current account and admin interactions are previews and are not shared between users. Production concurrency and reliability will come from the API/database design you build later, while this frontend can keep the same component contracts.
