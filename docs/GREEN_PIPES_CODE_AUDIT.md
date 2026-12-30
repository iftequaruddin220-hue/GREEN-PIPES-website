# GREEN PIPES Website — Repository-Verified Technical Audit

**Audit target:** `iftequaruddin220-hue/GREEN-PIPES-website`  
**Branch / commit:** `main` / `eaba95872e5681974e267323ab4deacbac2bcb0e`  
**Commit date:** 29 December 2026  
**Repository:** https://github.com/iftequaruddin220-hue/GREEN-PIPES-website  
**Deployment URL recorded in repository metadata:** https://green-pipes-website.vercel.app  
**Audit type:** static source/tree review through the GitHub repository API and cross-file reference checks. No repository files were modified.

> **Scope and limitation:** This is a repository-specific static audit of the exact commit above. I inspected the complete tracked tree (162 entries), core configuration, application entry points, all page/component source files, data/types/utilities, the Three.js modules, and the six existing test files. I could not run the project locally: the environment could not resolve `github.com` for a clone, and the GitHub connector does not execute builds or tests. Therefore build success, test pass status, package vulnerability status, deployed response headers, browser behavior, and Lighthouse/Core Web Vitals are **not claimed as tested**. The PDF in `public/assets/aistudio/` was identified in the tree but its contents were not inspected.

---

## 1. Executive assessment

The project is a **React 19 + TypeScript + Vite 8 + Tailwind CSS v4** single-page application with custom hash routing, Framer Motion transitions, a Three.js product presentation, static product data, a browser-side quotation cart, and a bilingual English/Arabic interface.

The codebase has a reasonably clear starting structure (`pages`, `components`, `data`, `utils`, `types`, `three`) and includes six unit-test files. It is not a WordPress or static-HTML site. The earlier generic report's WordPress suggestions do not apply.

### Main risk summary

| Area | Assessment | Why it matters |
|---|---|---|
| Architecture | **Medium** | Separation into pages/components/data exists, but all pages are statically imported from the application entry point. |
| Performance | **Medium–High opportunity** | The home page's Three.js dependency is reachable from the static app import graph even when visiting other routes; image and font payloads need measurement. |
| Product/pricing data | **Potentially High** | Numeric prices remain in public source data and test fixtures, although the UI explicitly says no prices are shown. Confirm the client's disclosure policy. |
| Contact/lead capture | **Scope-dependent, High business impact** | The form validates and prepares a message, then opens a mail client; there is no server-side delivery or lead persistence in this repository. |
| Dead code | **Low, easy cleanup** | Three component files, one import, and one data constant are unreferenced in the current source graph. |
| Type safety / tooling | **Medium** | `lint` is only a TypeScript check, strict compiler options are not enabled, and tests have no package script. |
| SEO | **Medium** | One static HTML document and hash-based routes; title changes by language but not by route. |
| Security | **Unverified / scope-limited** | No app backend or API endpoint appears in the tree. Secrets are not present in the checked tree, but dependency audit and deployed headers were not run. |

**Overall:** the repository is organized enough to maintain, but I would not call it fully release-audited until the contact workflow is confirmed with the client, pricing/public-file exposure is resolved, route-level bundle splitting is considered, and the actual build/test/browser checks are run.

---

## 2. Verified architecture

```mermaid
flowchart TD
  A[index.html] --> B[src/main.tsx]
  B --> C[src/App.tsx]
  C --> D[Hash router: src/utils/router.ts]
  C --> E[Global shell: Navbar / Footer / ScrollProgress]
  C --> F[Page modules]
  F --> G[HomePage]
  G --> H[LivePipeHero3D]
  H --> I[Three.js assembly / models / textures / water flow]
  F --> J[ProductsPage]
  J --> K[ProductCatalogue + family cards / modals]
  F --> L[ContactPage]
  L --> M[GreenPipesLocationMap]
  C --> N[Local quote cart + localStorage]
  K --> O[productCatalogue.ts / content.ts / productStory.ts]
  M --> P[Google Maps iframe and external Maps links]
```

### Tree-level observations

- The repository contains **162 tree entries** and is not truncated.
- Main source folders are `src/components/`, `src/pages/`, `src/data/`, `src/utils/`, `src/types/`, and `src/three/`.
- There are **six test files**: five under `src/utils/` and one under `src/three/`.
- There is a `bun.lock`, but no `package-lock.json`, `pnpm-lock.yaml`, README, or `.github/workflows/` CI workflow in the inspected tree.
- `public/assets/catalogue/` contains product imagery and badges. These should not be bulk-deleted: image paths are generated dynamically as well as referenced directly.
- `public/assets/aistudio/` contains company/team photos, gallery images, and one 3,010,518-byte PDF with an opaque filename.

### Entrypoints and routing

- `index.html` mounts the React root and provides the one initial HTML title and description: [index.html](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/index.html).
- `src/main.tsx` creates the React root and renders `App`: [main.tsx](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/main.tsx).
- `src/App.tsx` owns language, route and quote-cart state, and the global shell: [App.tsx](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/App.tsx).
- `src/utils/router.ts` parses and builds `#/...` hash routes: [router.ts](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/utils/router.ts).

The existing folder boundaries are broadly sensible. I would **not** do a large directory reshuffle on a production-bound project just for aesthetics. Prioritize behavior, exposure, bundle weight, and testability first.

---

## 3. Findings and recommended fixes

### GP-01 — All pages are statically imported; Three.js is reachable from the application entry graph

**Severity:** Medium (performance / maintainability)  
**Evidence:** `src/App.tsx` lines 11–18 statically import every page. `src/pages/HomePage.tsx` lines 14–24 statically imports the 3D hero component, and `src/components/LivePipeHero3D.tsx` imports Three.js and its controls/environment helpers.

- [App.tsx lines 8–29](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/App.tsx#L8-L29)
- [HomePage.tsx lines 14–24](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/pages/HomePage.tsx#L14-L24)
- [LivePipeHero3D.tsx](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/components/LivePipeHero3D.tsx)

**Impact:** route-specific code is not explicitly lazy-loaded. Three.js is reachable through the initial import graph for any route, even pages that do not render the 3D experience. The actual emitted chunk layout and byte savings must be measured with a build; this finding is about the static dependency graph, not a measured bundle-size result.

**Recommended fix:** switch page imports to `React.lazy(() => import(...))` and render them inside `Suspense`. Consider separately lazy-loading `LivePipeHero3D` so Three.js is loaded only when the home hero is actually needed. Keep the fallback layout stable to prevent layout shift.

**Acceptance test:** visit every route directly and through the navbar; verify page transitions, Arabic RTL, home hero load, 3D controls, WebGL fallback, and console output. Capture before/after `dist/assets` sizes from a real build.

### GP-02 — Contact form is a mail-client handoff, not automatic lead submission

**Severity:** High business impact if the client expects automatic submissions; otherwise document it as the current intended workflow.  
**Evidence:** `ContactPage.tsx` lines 158–177 validates the form, generates a reference, builds a summary and updates UI state. It does not send a `fetch` request or call a backend. The resulting action at lines 293–306 is an `mailto:` link labelled “Open in Email App”.

- [ContactPage.tsx lines 158–177](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/pages/ContactPage.tsx#L158-L177)
- [ContactPage.tsx lines 284–316](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/pages/ContactPage.tsx#L284-L316)

**Impact:** the website does not guarantee the sales team receives an inquiry. The visitor must have a configured email application and must send the prepared email. There is no server-side lead record, delivery receipt, retry, spam handling, or form-submission log in this repository.

**Recommended fix:** decide the business requirement with the client. If the mailto flow is accepted, make the handoff explicit and test it on mobile and desktop. If leads must reliably reach sales, add a server-side endpoint or managed form service, validate again on the server, apply rate limiting/spam protection, and log delivery status without exposing credentials in the browser. Do not put email provider API secrets in frontend code.

### GP-03 — Product prices remain in the public repository even though the UI says prices are hidden

**Severity:** Potentially High; confirm whether the source price list is approved for public disclosure.  
**Evidence:** `src/data/productCatalogue.ts` retains numeric `price` data in the product-family rows and maps it into each `CatalogueItem`. `src/types/catalogue.ts` defines `CatalogueItem.price`. `src/utils/catalogue.ts` still contains price formatting and price-span calculations. The test suite checks individual numeric prices. Meanwhile `ProductCatalogue.tsx` explicitly labels its note “No prices shown on website”.

- [productCatalogue.ts](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/data/productCatalogue.ts)
- [catalogue.ts type definitions](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/types/catalogue.ts#L29-L43)
- [catalogue utility price logic](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/utils/catalogue.ts#L19-L38)
- [catalogue test price assertions](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/utils/catalogue.test.ts#L57-L100)
- [ProductCatalogue quotation note](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/components/ProductCatalogue.tsx#L572-L578)

**Impact:** hiding prices in the UI is not the same as removing them from the source. The GitHub repository is public, so anyone can inspect the product-price values and related tests. Whether a production bundle retains every numeric property depends on the build output and tree-shaking; the public source repository already exposes them regardless.

**Recommended fix if prices are confidential:** remove numeric price fields and price-only helpers from the public application source, remove the now-unused `CATALOGUE_CURRENCY_CONFIG` and `CATALOGUE_PRICING_NOTICE`, remove `minPrice` / `maxPrice` aggregation, remove price assertions from tests, and preserve `priceUnit` only where the UI uses it to say products are supplied per MT. Review the repository history as well: deleting the file in a new commit does not erase values from previous public commits. If the price list was ever confidential, discuss history cleanup and client authorization before rewriting public history.

**Important:** do not delete `priceUnit` blindly. The product card and specification modal still render the MT unit from that field.

### GP-04 — One unused data constant carries stale pricing/VAT copy

**Severity:** Low  
**Evidence:** `CATALOGUE_PRICING_NOTICE` is defined in `src/data/productCatalogue.ts` and is not referenced elsewhere in the application source. The notice says prices exclude 15% VAT, but the website now says it does not show prices.

- [productCatalogue.ts lines 28–32](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/data/productCatalogue.ts#L28-L32)

**Recommended fix:** remove this constant. This is a separate low-risk cleanup from the broader numeric-price data decision in GP-03.

### GP-05 — Three component files have no importer in the current source tree

**Severity:** Low  
**Reference check:** exact component names were searched across the tracked application source. The only matches for each candidate are its own declaration/export; no static or dynamic import was found.

| Candidate file | Evidence / action |
|---|---|
| `src/components/CatalogueProductCard.tsx` | No importer found. Safe candidate for deletion from the current source graph. |
| `src/components/ProductQuickDrawer.tsx` | No importer found. Safe candidate for deletion from the current source graph. |
| `src/components/SystemSelector.tsx` | No importer found. Safe candidate for deletion from the current source graph. |

Before deleting, search any external scripts or deployment-specific code not tracked in this repository, then delete these three files on a cleanup branch and run typecheck, unit tests, build, and page smoke tests.

**Do not delete `src/components/FinalCta.tsx`.** It is still imported by `src/pages/ProductDetailPage.tsx` and `src/pages/ProjectsPage.tsx`.

### GP-06 — One unused import in AboutPage

**Severity:** Low  
**Evidence:** `src/pages/AboutPage.tsx` imports `buildHash` from `../utils/router`, but the identifier appears only at the import statement within that file.

- [AboutPage.tsx lines 1–7](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/pages/AboutPage.tsx#L1-L7)

**Recommended fix:** remove `buildHash` from that import. Retain `RouteState`, since it is used in the page props.

### GP-07 — Unused price-formatting helper cluster remains in production utilities and tests

**Severity:** Medium if pricing must be removed; otherwise Low maintenance debt.  
**Evidence:** `formatPriceSpan()` has no production caller outside its own definition; `formatCataloguePrice()` is used by that helper and by unit tests. The product card/modal only use `priceUnit` to display MT, not the numeric prices.

- [catalogue.ts lines 19–38](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/utils/catalogue.ts#L19-L38)
- [catalogue.ts lines 476–496](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/utils/catalogue.ts#L476-L496)
- [catalogue tests lines 93–105 and 265](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/utils/catalogue.test.ts)
- [ProductFamilyCard MT label](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/components/ProductFamilyCard.tsx#L180-L192)
- [ProductFamilyModal unit column](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/components/ProductFamilyModal.tsx#L236-L285)

**Recommended fix if pricing is intentionally removed:** delete `formatCataloguePrice()` and `formatPriceSpan()`, remove `CurrencyConfig` and the currency config constant, remove `ProductFamily.minPrice` / `maxPrice` and their aggregation, and remove their tests. Keep the product-unit fields needed by the current UI. Do this as one coherent change so types, fixtures and tests remain consistent.

### GP-08 — Package scripts are incomplete / misleading

**Severity:** Medium (developer workflow)  
**Evidence:** `package.json` has `build`, `preview`, `clean`, and `lint`; `lint` runs `tsc --noEmit`, which is type-checking rather than style linting. There is no `test` script despite six files using `node:test`. `clean` invokes `rm -rf dist server.js`, but no `server.js` exists in the tree and the command is not portable to the default Windows command shell. There is a `bun.lock` and no `package-lock.json`.

- [package.json lines 1–40](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/package.json)
- [repository tree](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/tree/eaba95872e5681974e267323ab4deacbac2bcb0e)

**Recommended fix:** rename `lint` to `typecheck` (or preserve it as an alias for compatibility), add an explicit `test` script that runs all six test files, and make `clean` cross-platform or remove the obsolete `server.js` target. Use the lockfile's package manager consistently. With the current tree, `npm ci` is not the right install command because there is no `package-lock.json`; use Bun with the committed `bun.lock`, or intentionally generate and commit an npm lockfile if npm is the project's chosen package manager.

### GP-09 — TypeScript configuration does not enable strict checking

**Severity:** Medium  
**Evidence:** `tsconfig.json` does not set `strict`, `noUnusedLocals`, or `noUnusedParameters`. It enables `allowJs`, and lists `google.maps` as a global type package even though the current map component builds a Google Maps iframe URL and does not import the React Google Maps SDK.

- [tsconfig.json](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/tsconfig.json)

**Recommended fix:** add strictness in stages (`strict: true` first on a branch, fix errors, then consider unused-local/parameter checks). Remove `google.maps` from `compilerOptions.types` only after removing `@types/google.maps` and confirming no other global map typings are used. `allowJs` can be disabled if there are no JavaScript source files requiring compilation.

### GP-10 — Stale direct dependencies and AI Studio template configuration

**Severity:** Medium (dependency maintenance / supply-chain surface)  
**Evidence:** The tracked source has no imports of `@google/genai`, `@vis.gl/react-google-maps`, `express`, or `dotenv`; the map uses a plain iframe and external Google Maps URLs. `@types/express` is also not needed by any current server source because no server file is present. The `google.maps` type entry in `tsconfig.json` is a related leftover. `.env.example` contains Gemini and `APP_URL` placeholders, but no checked application source reads those names. `metadata.json` still declares a server-side Gemini capability.

- [package.json](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/package.json)
- [GreenPipesLocationMap.tsx](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/components/GreenPipesLocationMap.tsx)
- [.env.example](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/.env.example)
- [metadata.json](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/metadata.json)

**Candidates to remove after a package-manager/build check:** `@google/genai`, `@vis.gl/react-google-maps`, `express`, `dotenv`, `@types/express`, and `@types/google.maps` (with the `google.maps` tsconfig type entry removed at the same time). `autoprefixer` also appears redundant with Tailwind v4's Vite plugin but should be confirmed against the final build pipeline before removal.

Do not blindly remove `three`, `@types/three`, React/Vite/Tailwind plugins, `tsx`, or `esbuild`. They participate in the active application/build/test chain or may be needed transitively. Check the package graph and run a frozen-lockfile install + build after dependency changes.

### GP-11 — Hash routing and document metadata limit page-specific SEO

**Severity:** Medium  
**Evidence:** the app uses `#/about`, `#/products`, and similar fragment routes. `index.html` defines a single description and social metadata. `App.tsx` changes `document.title` based only on language, not route.

- [router.ts lines 9–17 and 51–77](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/utils/router.ts#L9-L17)
- [App.tsx lines 66–78](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/App.tsx#L66-L78)
- [index.html](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/index.html)

**Impact:** pages share the same HTML document and initial description; the app does not set unique descriptions or canonical/social metadata for each route. This can make separate page-level search indexing less predictable than ordinary path routes with rendered metadata.

**Recommended fix:** short-term, update title and description for each route and language and verify OG metadata. Longer-term, use path-based routing plus prerendering/SSR if SEO for each corporate page is commercially important. This is not a reason to rewrite routing on the eve of delivery unless the client has a concrete SEO requirement.

### GP-12 — Large public files and an unreferenced PDF need an explicit publication decision

**Severity:** Medium (performance) / Potentially High (confidentiality)  
**Evidence:** `public/assets/aistudio/` includes a 960,274-byte PNG and a 3,010,518-byte PDF. The PDF path does not appear in the application source references inspected. A file under Vite's `public/` directory is copied into the public build output under the same relative path.

- [public/assets/aistudio directory](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/tree/eaba95872e5681974e267323ab4deacbac2bcb0e/public/assets/aistudio)
- [AboutPage references company/team photos](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/pages/AboutPage.tsx)
- [content.ts references factory/gallery photos](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/src/data/content.ts)

**Recommended fix:** inspect the PDF and confirm whether it is an approved public brochure or an internal source/pricing document. If internal, remove it from `public/` and deal with its Git history because the repo is public. If it is intended as a public download, rename it to a human-readable file name, link it deliberately, and optimize/compress it if possible. Convert oversized photographic PNG/JPEG assets to appropriately sized WebP/AVIF variants where visual quality permits. Do not delete the other AI Studio photos just because their filenames look generated: `AboutPage.tsx` and `content.ts` reference those image assets.

### GP-13 — Vite contains a custom copy plugin for a directory that is absent in the current tree

**Severity:** Low / conditional  
**Evidence:** `vite.config.ts` lines 12–28 copies `src/assets` into `dist/src/assets`, but the inspected repository tree contains no `src/assets` directory and no app source references to `/src/assets`. The plugin therefore appears to be a no-op for the current tracked tree. Its own comment says it exists for generated assets and says not to remove it.

- [vite.config.ts lines 12–28](https://github.com/iftequaruddin220-hue/GREEN-PIPES-website/blob/eaba95872e5681974e267323ab4deacbac2bcb0e/vite.config.ts#L12-L28)

**Recommended fix:** leave it in place until confirming whether Google AI Studio's generation workflow creates `src/assets` at build time or whether a future edit uses `/src/assets/...`. If that workflow is no longer used, remove the plugin and its `fs` import in a separate tested cleanup. Do not delete it just because the folder is currently absent.

### GP-14 — Type-check command is not a substitute for full quality/security verification

**Severity:** Medium (release process)  
**Evidence:** there is no CI workflow in the tree and no `test` or `audit` script. The repo contains unit tests but they are not exposed through `package.json` scripts. No E2E/browser test suite was found in the inspected tree.

**Recommended fix:** make a repeatable local verification script and add CI on pushes/PRs. At minimum: frozen-lockfile install, typecheck, unit tests, production build, dependency vulnerability scan, and smoke tests against the built site. Add browser tests for EN/AR navigation, product filters, quote cart persistence, mailto handoff, factory gallery lightbox, Google Maps location switcher, and Three.js fallback.

---

## 4. Exact deletion / cleanup list

### A. Low-risk candidates — verified unreferenced in the current application source

These can be deleted on a cleanup branch after running the checks in section 7:

1. `src/components/CatalogueProductCard.tsx`
2. `src/components/ProductQuickDrawer.tsx`
3. `src/components/SystemSelector.tsx`
4. Remove the unused `buildHash` import from `src/pages/AboutPage.tsx` (do not remove `RouteState`).
5. Remove `CATALOGUE_PRICING_NOTICE` from `src/data/productCatalogue.ts`.

### B. Conditional cleanup — do this only if the client confirms public prices are not allowed

1. Remove `formatCataloguePrice()` from `src/utils/catalogue.ts`.
2. Remove `formatPriceSpan()` from `src/utils/catalogue.ts`.
3. Remove `CATALOGUE_CURRENCY_CONFIG` and `CurrencyConfig` if no price display remains.
4. Remove `ProductFamily.minPrice` and `maxPrice`, plus their calculation in `groupCatalogueByFamily()`.
5. Remove numeric `price` fields/tuple values from `CatalogueItem` and `src/data/productCatalogue.ts`.
6. Update `src/utils/catalogue.test.ts` to remove numeric-price assertions and formatter tests. Keep tests for category/filter/cart behavior and retain `priceUnit` if the MT label remains in the product UI.
7. Inspect/remove the 3 MB PDF from `public/assets/aistudio/` only after confirming what it contains and whether the client approved it for public hosting. Address old Git history if confidential.

### C. Do NOT delete these

- `src/components/FinalCta.tsx` — still used by ProductDetailPage and ProjectsPage.
- `src/components/GreenPipesLocationMap.tsx` — used by ContactPage; it implements a Google Maps iframe and external links.
- `src/components/LivePipeHero3D.tsx` and the `src/three/` modules — used by the home page.
- `src/components/Reveal.tsx`, `SafeImage.tsx`, `ScrollProgress.tsx`, and shared layout components — referenced by active pages/components.
- `public/assets/catalogue/*` — a mix of direct and dynamic family image references.
- `public/assets/aistudio/*` photos — several are referenced by `AboutPage.tsx` / `content.ts`.
- `priceUnit` fields until you intentionally remove the current MT-unit labels in the catalogue UI.

---

## 5. Recommended target structure

Keep the current broad layout. It is already understandable. The main improvement is not moving files; it is making import boundaries explicit and separating business data from presentation and client-only heavy modules.

```text
src/
  app/
    App.tsx                 # route shell, language and quote state
    routes.ts               # route definitions / lazy imports
  pages/                    # route-level screens, loaded lazily
  components/
    layout/                 # Navbar, Footer, ScrollProgress
    catalogue/              # product catalogue components
    contact/                # contact form and location map
    company/                # about/manufacturing/quality sections
    3d/                     # LivePipeHero3D and model controls
  data/
    company.ts              # company facts and translations
    products.ts             # public product data only
    productStory.ts         # product story/gallery content
    assets.ts               # centralized asset paths
  utils/
    router.ts
    catalogue.ts            # non-sensitive catalogue operations
    validation.ts
    productStory.ts
  three/                    # Three.js scene/model construction
  types/
  index.css
```

Treat this as a gradual target, not a mandatory same-day rewrite. The highest-value structural change is lazy-loading pages and the 3D hero. A broad folder rename risks breaking imports for little immediate customer value.

---

## 6. Recommended remediation order

### Priority 0 — client data / business behavior

1. Confirm whether numeric product prices and the source PDF are approved for public access.
2. Confirm whether the `mailto:` quote workflow is acceptable or whether the sales team expects automatic lead delivery.
3. Verify company facts displayed publicly: warranty duration, certification names, factory size, years of experience, management names/roles, and facility addresses. Code inspection cannot validate those business claims.

### Priority 1 — low-risk cleanup

1. Delete the three unreferenced component files listed above.
2. Remove the unused `buildHash` import.
3. Remove `CATALOGUE_PRICING_NOTICE`.
4. Fix package scripts and add the test command.

### Priority 2 — performance

1. Lazy-load route pages.
2. Lazy-load the Three.js hero.
3. Optimize large photographs and confirm no image is eagerly loaded below the fold.
4. Reduce font families/weights or self-host appropriately subsetted WOFF2 assets if font transfer is material.
5. Measure real before/after bundle sizes and Lighthouse on production-like hosting.

### Priority 3 — reliability / SEO / hardening

1. Add strict TypeScript incrementally.
2. Add CI with typecheck, tests, build, and dependency scanning.
3. Add route-specific title/description and canonical/social metadata or prerender the marketing routes.
4. Test the contact handoff across devices; add server-side submission only if required by the client.
5. Verify deployed HTTPS, security headers, error handling, and backup/rollback process at Vercel / domain level.

---

## 7. Validation checklist and commands

### Install and baseline

Because the repository has `bun.lock` but no `package-lock.json`, use the committed Bun lockfile unless the team deliberately standardizes on npm:

```bash
bun install --frozen-lockfile
bun run lint       # currently tsc --noEmit; rename to typecheck in a cleanup PR
bun run build
```

### Run the six existing Node test files

There is no `test` script yet. With the current `tsx` dev dependency, run the files explicitly:

```bash
bunx tsx --test \
  src/utils/catalogue.test.ts \
  src/utils/productStory.test.ts \
  src/utils/router.test.ts \
  src/utils/systemFinder.test.ts \
  src/utils/validation.test.ts \
  src/three/assemblyConfig.test.ts
```

After verification, add the same command as a package script so it is not dependent on a developer remembering the file list.

### After dead-code removal

```bash
bun run lint
bunx tsx --test \
  src/utils/catalogue.test.ts \
  src/utils/productStory.test.ts \
  src/utils/router.test.ts \
  src/utils/systemFinder.test.ts \
  src/utils/validation.test.ts \
  src/three/assemblyConfig.test.ts
bun run build
```

### Browser smoke tests

- Open each route directly and via navbar links.
- Switch English ↔ Arabic; verify `lang`, `dir`, layout direction and all labels.
- Test product search, category filtering, size filtering, sorting, card/table modes, product detail modal and quote-cart add/update/remove/clear.
- Refresh the page and confirm quote-cart persistence.
- Submit valid/invalid contact enquiries; verify the prepared email content and the actual mail-client handoff.
- Test About gallery open/close/next/previous on keyboard and touch.
- Switch Riyadh HQ / Al-Kharj map views; ensure iframe and external directions links are correct.
- Exercise 3D model selection, orbit/zoom/reset, responsive layout, WebGL unavailable fallback, and reduced-motion behavior.
- Check browser console and network tab for 404s, failed images, font errors, and unexpected third-party requests.

### Production verification

- Run Lighthouse/PageSpeed on the deployed domain on mobile and desktop.
- Inspect the built `dist/` for public PDFs, source price values, large files and accidental environment artifacts.
- Verify HTTPS, redirects, cache headers, CSP/other security headers, and Vercel environment settings.
- Confirm no `.env` or real API key is tracked. The inspected tree contains only `.env.example` and `.gitignore` ignores `.env*` while allowing `.env.example`.
- Create a release tag and confirm a known-good rollback commit before handing over.

---

## 8. Delivery readiness checklist

- [ ] Client confirms the pricing data and source PDF may or may not be public.
- [ ] Client confirms contact form behavior (mailto handoff vs automatic submission).
- [ ] Company claims, leadership details, certifications, warranty and addresses have been approved by Green Pipes.
- [ ] The three unreferenced components and unused import are removed on a separate branch.
- [ ] Typecheck passes.
- [ ] All six unit-test files pass.
- [ ] Production build succeeds using the committed lockfile.
- [ ] EN/AR routes, catalogue, quote cart, contact, map and 3D experiences pass browser smoke tests.
- [ ] PDF and large image assets are reviewed and approved for public deployment.
- [ ] Lighthouse / responsive checks are captured for the deployed domain.
- [ ] Domain, DNS, Vercel project, repository, and any external accounts have clear client ownership/access.
- [ ] Backup, rollback commit, known limitations and handover notes are documented.

---

## 9. What this audit does and does not prove

**Verified from repository contents:** stack and tracked structure; current commit identity; static import graph; dead-component candidates; unused AboutPage import; unused pricing notice; public price data and price-related tests; contact-form mailto behavior; package-script/lockfile mismatch; hash-routing and metadata behavior; and the tracked public PDF/image sizes.

**Not verified in this environment:** successful install, TypeScript check, unit-test results, production build, exact JS/CSS chunk sizes, live site behavior, Lighthouse scores, runtime exceptions, current package CVEs, Vercel settings, DNS/SSL configuration, security headers, client email delivery, or the contents/confidentiality status of the PDF.

This distinction matters: this report is a genuine source-based audit, but it is not a substitute for a build and browser QA run against the deployed site.
