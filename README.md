# Mobile Mix — bilingual phone store

Responsive English ⇄ Arabic store for **new** and **used** phones plus **accessories**. Prices are in **Algerian dinar (DA)** and all digits are English-style.

## Files

- `index.html` — storefront structure (`data-i18n` keys)
- `admin.html` — admin interface for adding/removing phones and accessories, and comparing them
- `config.js` — public Supabase URL + anon key (safe to publish; no secrets)
- `backend.js` — Supabase adapter: products, auth, Storage photos, Realtime sync; falls back to localStorage when config is empty
- `supabase-schema.sql` — one-time database, RLS, Storage and Realtime setup
- `data.js` — shared translations, default/offline catalogue, synchronous `MM` API backed by Supabase when configured
- `app.js` — storefront: language toggle, phone filters, ±5,000 DA price range, cart, dynamic Accessories section
- `admin.js` — admin form, catalogue list, type/brand fields, language/catalogue change events
- `brands-algeria.json` — editable source of truth: top 10 brands per section (New, Used, Accessories)
- `brands.js` — loads the JSON; identical offline fallback exposed as `MM.brands`
- `phone-kb.js` — local knowledge base for phones and accessories (no API, no key, works offline)
- `assistant.js` — type-aware AI Assist form filler for the admin form
- `compare.js` — shared comparison engine used by **both** admin and storefront
- `styles.css` — responsive layout + RTL support + animated details overlay

## Run it locally

- Right-click `index.html` → **Open with Live Server** (installed), or
- open `index.html` / `admin.html` directly in a browser, or
- while this session is alive: `http://localhost:4173/` and `http://localhost:4173/admin.html`.

With empty `config.js`, the site runs in local demo mode and saves products in this browser only.

## Supabase setup (free, shared catalogue)

1. Create a free project at <https://supabase.com>.
2. Open **SQL Editor** and run the whole `supabase-schema.sql` file.
3. In **Authentication → Users**, add your admin email/password. Enable MFA if you want.
4. Run this in SQL Editor, replacing the email:

   ```sql
   update public.profiles set role = 'admin' where email = 'your-email@example.com';
   ```

5. In **Project Settings → API**, copy the **Project URL** and **anon/public key**.
6. Paste them into `config.js`:

   ```js
   window.MM_CONFIG = {
     url: 'https://YOUR-PROJECT.supabase.co',
     anonKey: 'YOUR-ANON-KEY',
     bucket: 'product-photos'
   };
   ```

   The anon key is safe in a public repo because RLS enforces access. **Never** put the `service_role` key or DB password in the browser.

Admin writes are allowed only when `profiles.role = 'admin'`. Visitors can read active products only.

## Hosting (Cloudflare Pages, free)

The GitHub repo is `https://github.com/youcefg0hlam/mobile-mix`.

1. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** and select `mobile-mix`.
2. Framework preset: **None**. Build command: **empty**. Output directory: **/**.
3. Deploy. Your public URL is `https://mobile-mix.pages.dev`.
4. The live storefront is `https://mobile-mix.pages.dev/` and the private admin is `https://mobile-mix.pages.dev/admin.html`. There is no Admin link in the public storefront. The admin is protected by Supabase Auth plus an `admin` role check, and all writes are enforced by RLS. `admin.html` also has a `noindex` meta tag.

## Admin

Open the private admin URL `https://mobile-mix.pages.dev/admin.html` (or local `admin.html`) and sign in with the owner-provided admin account. Fill in:

- **Product type**: Phone or Accessory
- **Brand** (suggested from `brands-algeria.json` for the selected type)
- name in English and Arabic
- price in DA and warranty months
- for phones only: condition (**New** or **Used**), storage, battery health (used only) and colour
- specs (one per line, EN + AR)
- note (EN + AR)
- up to 6 product photos per item (`image/*`, multiple selection)

Photos are resized and compressed in the browser, then uploaded to the Supabase `product-photos` bucket. Their public URLs are stored in the `products` row and shown on the storefront card (first image with a count badge) and in the details overlay (gallery with thumbnails, arrows and keyboard ← / →). Remove any pending photo with the × button on its preview before saving. Phone-only fields are hidden when you pick Accessory. Saved products appear in every visitor's storefront immediately through Supabase Realtime: phones in **New / Used**, accessories in **Accessories**. Delete works from the admin list and removes the linked photos. With empty `config.js`, everything falls back to this browser's `localStorage` under `mm-products`.

## Algerian brand data

`brands-algeria.json` holds ten popular brands for each section:

- **New**: iPhone, Samsung Galaxy, Xiaomi, OPPO, Honor, Huawei, Vivo, OnePlus, Google Pixel, Realme
- **Used**: iPhone, Samsung Galaxy, Huawei, Xiaomi, OPPO, Vivo, Honor, OnePlus, LG, Nokia
- **Accessories**: Anker, Baseus, UGREEN, Samsung, Apple, Xiaomi, JBL, Sony, Spigen, OtterBox

Edit the JSON to change the data; `brands.js` carries an identical fallback when the pages are opened directly from disk. The admin brand field and the local AI both read `MM.brands`.

## AI Assist (local, free, no API key)

Type a product name in **Name (English)** — e.g. `iPhone 13 128GB`, `Galaxy S24`, `Anker charger`, `UGREEN cable` or `JBL earbuds` — then click **AI Assist / مساعدة ذكية**.

- Matches a local knowledge base of phones and accessories; the top Algerian brands come from `brands-algeria.json`.
- Detects the section: typing `Anker charger` while Phone is selected switches the form to Accessory; typing a phone name while Accessory is selected switches back to Phone.
- Fills Arabic name, brand, specs (EN + AR), a general note and storage for phones. It never fills price or condition — those stay under your control.
- Only fills fields that are still empty, so it will not overwrite your edits.
- Everything is a **suggestion**: review and edit before clicking **Add product**. Nothing is saved automatically.
- Unknown names show a clear "No local match" message. Add more entries by extending `catalogue` or `accessoryCatalogue` in `phone-kb.js`.

## Comparison (admin + storefront)

Both `admin.html` and the storefront's **Compare** section use the same `compare.js` engine and the same `MM.getProducts()` catalogue.

- Pick any two products — phones or accessories, including admin-added and AI-filled ones. Mixed comparisons work too.
- Side-by-side table: product type, brand, condition (phones), price (DA), storage and battery (when saved on both), warranty, specs and note. Winners are marked with a ✓.
- A **winner banner**, score bar and highlighted winning column show which product comes out ahead. The score is out of 100: price 40, storage 20, battery 20, warranty 20. Storage/battery only count for two phones; missing factors are skipped and the remaining weights are re-normalised.
- The **AI verdict** names the product with the lower price, better battery, longer warranty or larger storage and includes the actual values, followed by a short explanation of the scoring. Nothing is invented; missing values show **Not provided / غير متوفر**.
- In the storefront, click **View details ↗** on a card (or press Enter while it is focused) to open an animated details overlay. It includes an **Add to comparison** button that puts that product into slot A and scrolls to the comparison section.
- Language changes, adds and deletes refresh the comparison automatically in both places.

No API call is made. If you later want a hosted AI for unknown models or generated prose, add a server-side `/api/ai` proxy and keep the key off the browser.

## Live admin ⇄ store connection

Both pages use the same `window.MM` catalogue. With Supabase configured, Realtime pushes product changes to every open client and admin tab, then `MM.refreshProducts()` fires the existing `mm:catalogue-changed` event. In local demo mode, browser `storage` events provide the same sync on one machine.

- adding or deleting any product in admin updates every visitor's storefront immediately
- switching language on either page updates the other tab (including RTL)
- AI usage counters update live in the admin dashboard

Products saved after AI Assist carry `aiAssisted: true` and show an **AI-filled / معبأ بالذكاء** badge on the storefront card, in the details overlay and in the admin list.

## AI performance

The **AI performance** panel in `admin.html` shows successful fills, no-match attempts, comparisons run, AI-filled products in the catalogue, AI-assisted saves, the most-filled models and the last assist time. Counters are stored under `mm-ai-stats` in `localStorage`; **Reset stats** clears them. Storefront comparison selections and admin AI Assist clicks feed the same counters, so you can watch how the AI is performing from either interface.

## Price filter

Enter a **target price in DA** in the filter bar. The store shows phones priced within **5,000 DA above or below** that value. Leaving it empty shows all phones.

## Installed VS Code extensions

Live Server, Prettier, ESLint, HTML CSS Support, Auto Rename Tag, Path Intellisense, Code Spell Checker.
