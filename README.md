# Cali Construction & Remodeling

Astro website for a Bay Area construction and remodeling company. The visual system follows the supplied reference screens: navy typography, a yellow accent, generous spacing, outlined cards, a process timeline, and a dark footer.

## Routes

- `/` home
- `/services/` services overview
- `/services/kitchen-remodeling/`
- `/services/bathroom-renovation/`
- `/services/room-additions/`
- `/services/flooring/`
- `/services/painting/`
- `/services/decks-outdoor-spaces/`
- `/services/general-repairs/`
- `/projects/`, `/about/`, `/how-we-work/`, `/contact/`

Each service is generated as its own static HTML page with unique copy, metadata, breadcrumbs, internal links, and Service structured data.

## Commands

```sh
npm install
npm run dev
npm run check
npm run build
npm run preview
```

## Configuration

Copy `.env.example` to `.env` and provide the final canonical domain. Optional contact values can be added when the company confirms its phone, email, service area, and WhatsApp number.

The site uses optimized project and service imagery from `public/images/optimized`.
