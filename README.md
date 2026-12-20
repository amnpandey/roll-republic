# Roll Republic

A premium, mobile-responsive storefront for **Roll Republic**, a global stuffed-flatbread roll brand.

**Tagline:** Wrap the World. One Roll at a Time.

The site is a Next.js App Router application with a charcoal / orange / cream identity, sample catalog data, cart persistence, and a demo checkout. It is structured so a backend, Razorpay, customer accounts and an admin dashboard can be added later without rewriting the UI.

## What’s included

- Homepage, menu, product details, roll builder, cart, demo checkout, About and Contact
- Categories: Indian Classics, Mexican, Asian Fusion, Mediterranean
- Signature rolls: Paneer Tikka, Chicken Tikka, Mexican Veg, Schezwan Chicken
- Prices in INR
- Product search, category/diet filters and sorting
- Cart management with `localStorage` persistence
- SEO metadata, JSON-LD, sitemap and robots
- Accessible navigation, skip link, labels and focus states

## Architecture

```
app/                  Routes, metadata, sitemap, robots
components/           Layout, menu, product, builder, cart, checkout, UI
lib/catalog.ts        Sample catalog (swap for an API later)
lib/cart-store.tsx    Client cart + localStorage
lib/builder.ts        Custom roll options and pricing
lib/payments/demo.ts  Demo payment methods; Razorpay adapter goes here
lib/api/client.ts     Future HTTP client
types/                Shared TypeScript models
```

Current data flow:

1. Catalog pages read from `lib/catalog.ts`.
2. Cart state lives in React context and syncs to `localStorage`.
3. Checkout creates a demo order only. No payment is captured.

Future backend path:

1. Point catalog reads at `NEXT_PUBLIC_API_BASE_URL`.
2. Replace `lib/payments/demo.ts` with a Razorpay order + verification flow.
3. Add authenticated account routes and an `/admin` dashboard behind the same types.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy to GitHub

This project lives in its own folder, separate from other local repositories.

```bash
cd /Users/amarpandey/gitlocal/roll-republic
git add .
git commit -m "Launch the Roll Republic storefront"
gh repo create roll-republic --public --source=. --remote=origin --push
```

If the GitHub CLI is not available:

1. Create an empty repository named `roll-republic` on GitHub.
2. Then run:

```bash
git remote add origin https://github.com/<your-username>/roll-republic.git
git branch -M main
git push -u origin main
```

## Deploy to Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new).
2. Import the `roll-republic` GitHub repository.
3. Keep the default Next.js settings:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output: managed by Vercel
4. Add environment variables if needed:
   - `NEXT_PUBLIC_SITE_URL` = your production URL, for example `https://roll-republic.vercel.app`
5. Deploy.

Vercel will rebuild on every push to the connected branch.

### Optional Vercel CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

## Notes

- Food photography is loaded from Unsplash and optimized by `next/image`.
- Checkout, contact and payment are demonstrations.
- Do not commit real Razorpay secrets. Use Vercel environment variables when payments go live.
