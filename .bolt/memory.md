# Project memory

## Product intent & audience

- Business website for **OM Tours & Travels**, a tours/travels agency.
- Audience: prospective customers needing contact info (phone, social) and travel booking services.

## Brand personality & voice

- Customer-facing, approachable; contact and social presence are important trust signals.

## Visual design & UX direction

- Vite + React + Tailwind; lucide-react for icons (per `.bolt/prompt`).
- Social icons (Facebook, Instagram) appear in multiple surfaces: footer, contact page cards, "Follow Us" section with post previews; footer icons are expected to be functional links.
- Phone numbers are rendered as tappable `tel:` links, shown in contact page, footer, and CTA sections.

## Decisions, constraints & rationale

- Contact numbers centralized in shared constants (e.g., `PHONE_NUMBER`) and consumed across components; a second number **8802256622** was added alongside the original everywhere.
- Canonical social URLs:
  - Instagram: https://www.instagram.com/omtourstravels24/
  - Facebook: https://www.facebook.com/p/OM-Tours-Travels-61576667016107/
- All social touchpoints (contact cards, Follow Us section, footer icons) link to these accounts.

## Open questions & assumptions

- Assume the two phone numbers are equally primary (no preferred number indicated).
- Original/first phone number value not yet recorded in memory; should be captured if referenced again.