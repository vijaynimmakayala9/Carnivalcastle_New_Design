# Carnival Castle — shared royal design release

Based on the uploaded carnival-castle-next (2).zip. Existing latest homepage, header, festival themes, theatre media, coupons, journey and occasion arch carousel retained. Shared festival section spacing is now 32/40/48px. Existing individual page content and booking demo retained; not every page has been individually redesigned.

## Shared packages

`src/components/Global/PackageCards.jsx` is the only package card implementation. Marketing pages pass `packages`; booking steps also pass `selectedPlan`, `onSelect`, and `formatPrice` to retain selection and demo pricing. The 1-second inclusion highlight respects reduced motion, visibility and pause controls.

## Occasion routes

`/occasions` lists occasions. `/occasions/[slug]` renders a common detail component, with original descriptions, images, FAQs and enquiry/gallery. Old birthday, anniversary, proposals, kids and bride-to-be URLs redirect through the existing proxy (308). `/occassions` and `/combooccassions` remain booking steps and must not be renamed. Sitemap and navigation point to canonical routes.

## Run

Node >=20.9: `npm ci`, `npm run dev`, `npm test`, `npm run build`.

## Validation and limitations

46 automated Node tests passed; tests were updated for the dynamic route layout, current uploaded header labels and existing remote media. Static JS/JSX syntax and local import paths checked. Production build and browser tests not run: offline dependency installation failed (missing cached zod-validation-error). Remote media availability unverified. Booking remains a frontend demonstration; no backend or payment integration added. Git history, dependency folders and build caches omitted from archive.
