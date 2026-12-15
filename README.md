# Web demos

Ten demo sites for fictional Indonesian businesses and communities, used as portfolio samples for the website service (see `../website-service-indonesia.md`).

| Path | Demo | Package it shows |
|---|---|---|
| `/klinik` | Klinik Gigi Arunika: dental clinic | Company Profile |
| `/catering` | Dapur Sehari: healthy catering | Landing Page |
| `/toko` | Kopi Lereng: coffee roastery | Toko Online |
| `/wedding` | Laras Rasa Catering: wedding & event catering | Catering Wedding (piring terbang course order, date-check form → WA) |
| `/restoran` | Pawon Simbah: Javanese restaurant | Landing Page Restoran (photo menu, order slip → WA, table booking → WA, live open/closed status, branches) |
| `/klub-motor` | Jejak Aspal Touring Club: motorcycle touring club | Company Profile Komunitas (event calendar with quotas, riding formation & hand signals, chapters, board, gallery lightbox, merch, join form with live member card → WA) |
| `/mancing` | Joran Senja: fishing community | Community site (video, members, schedule, gallery) |
| `/rental` | Lajur Rent Car: car rental, Surabaya | Rental (fleet with day/week/month prices, class filter, price checker with discounts & delivery → WA, rental terms) |
| `/mua` | Laksmi Rias & Busana: makeup artist + attire rental, Semarang | MUA (pricelist tabs, availability calendar, package calculator with DP → WA, attire catalog by colour, portfolio lightbox) |
| `/dekorasi` | Kembang Gading Dekorasi: wedding decoration, Pekanbaru | Decoration (theme studio, packages, package builder + availability calendar → WA, filterable gallery lightbox) |

The home page `/` is the Mocu Digital sales page (since 2026-12-15): a static `public/index.html` with inline CSS/JS, moved here from the mogacuan.id hub by `mogacuan-hub/tools/to-mocu.cjs` (fonts and demo screenshots in `public/assets/`, link preview `public/og/home.jpg`). Its prices, "Cara kerja" steps and FAQ are typed in the HTML, so keep them in step with `src/data/harga.ts` by hand.

Also `/harga`: the real pricelist for the website service (prices in `src/data/harga.ts`, same ink/cream/sun look as the home page). Set `WA_NUMBER` in that file to route its WhatsApp buttons to your number. The deal flow on both pages (free sample → 7-day trial on our subdomain → 50% when they keep it → 50% when live) must match `closing-kit/README.md` §1.

And `/kenapa-website`: why an UMKM needs a website, with two calculators, for WhatsApp chats and the Instagram bio. Every number on it needs a source in its `sources` list; its prices are written in the page itself, so update them together with `harga.ts`. These two are the only indexable pages.

Stack: Astro 7 + Tailwind 4, static output. The klinik, catering, toko and wedding demos use inline SVG art only. The fishing demo uses real photos (optimized to WebP by `astro:assets`) and short MP4 clips that load only when scrolled into view and are skipped on data-saver.

### Media credits (restaurant, touring club, rental, MUA and decoration demos)

- Photos are hotlinked from the [Unsplash](https://unsplash.com) CDN (free under the [Unsplash License](https://unsplash.com/license)) and sized per breakpoint with its URL params (`src/lib/unsplash.ts`). The photo ids live in `src/data/restoran.ts`, `touring.ts`, `rental.ts`, `mua.ts` and `dekorasi.ts`; the people and work in them are not the fictional businesses' clients; for a client build, swap them for the client's own photos. Touring club board members get drawn helmet avatars because the people in the photos are not them.

### Media credits (fishing demo)

- Photos: [Unsplash](https://unsplash.com), free under the [Unsplash License](https://unsplash.com/license). Files live in `src/assets/mancing/`; `CREDITS.md` there maps each file to its Unsplash image ID.
- Videos: [Pexels](https://www.pexels.com), free under the [Pexels License](https://www.pexels.com/license/): hero [4210478](https://www.pexels.com/video/silhouette-of-a-man-fishing-4210478/), strike [31268590](https://www.pexels.com/video/fishing-from-a-boat-on-calm-waters-31268590/), cheers [7147683](https://www.pexels.com/video/group-of-friends-clinking-beer-bottles-7147683/), bonfire [7147691](https://www.pexels.com/video/group-of-friends-enjoying-bonfire-on-beach-7147691/).
- People in the photos are not the fictional members; member avatars are drawn initials on purpose.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static files in dist/
```

Live at https://digital.mogacuan.id/ (GitHub Pages custom domain; old panambang.github.io/web-demos/ links redirect there; deployed by `.github/workflows/deploy.yml` on every push to `main`).

To serve under a sub-path (e.g. `/demos` on the portfolio), build with `BASE_PATH=/demos npm run build`.

## What is mocked

- **WhatsApp:** links use `https://wa.me/?text=...` with no number, so visitors pick a chat. For a client, put the shop's number after `wa.me/`.
- **Store shipping:** sample rates per city and courier in `src/data/toko.ts`. In production, call Biteship or RajaOngkir.
- **Store payment:** the QRIS code and VA numbers are fake, and "Simulasikan pembayaran berhasil" stands in for the payment gateway webhook. In production, use Midtrans/Xendit Snap with the client's own merchant account.
- **Maps:** an SVG illustration. In production, embed Google Maps.

All names, people, prices and reviews in the seven demos are fictional. Each page shows a DEMO bar saying so.
