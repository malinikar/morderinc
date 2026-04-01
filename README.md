# Morder Inc – Immersive Team Mystery Website

Marketing site for Morder Inc’s in-person, social-deduction murder mystery experiences. The single-page flow mirrors the provided Figma prototype with cinematic hero, scenario highlights, process overview, pricing tiers, testimonials, FAQs, and a booking inquiry form.

## Stack

- [Next.js 15 App Router](https://nextjs.org/docs/app) + TypeScript
- Tailwind CSS v4 (utility classes defined in `app/globals.css` plus custom helpers)
- [`lucide-react`](https://www.npmjs.com/package/lucide-react) icon set
- Fonts: Space Grotesk (body) + Cormorant Garamond (display) via `next/font`

## Design References

- Prototype: https://www.figma.com/proto/TOGZh2jMvn351F0IFyuK0G/Murder-Updated--Copy-
- Component file: https://www.figma.com/design/TOGZh2jMvn351F0IFyuK0G/Murder-Updated--Copy-

## Running Locally

```bash
npm install
npm run dev
# visit http://localhost:3000
```

### Quality checks

- `npm run lint` – ESLint on all app code
- `npm run build` – production bundle (recommended before deploy)

## Project Structure

- `app/page.tsx` – All page sections + marketing data (stats, scenarios, packages, FAQs)
- `app/globals.css` – Tailwind base import plus noir gradients, glass cards, helper classes
- `.github/copilot-instructions.md` – Guidance for future Copilot sessions (stack, styling rules)

## Customization Tips

1. Update section content by editing the arrays at the top of `app/page.tsx`.
2. Keep `.morder-shell`, `.scrim-card`, `.section-label`, `.gradient-text`, and `.even-grid` classes for consistent visual language.
3. When wiring the booking form, POST to an API route or third-party tool and surface success states inline.

## Deployment

Deploy via [Vercel](https://vercel.com/) or any Node-friendly host:

```bash
npm run build
npm start
```

Environment variables are not required yet; add a `.env.local` file once integrations (CRM, email, CMS) are introduced.
