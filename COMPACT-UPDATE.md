# Compact responsive update

Based on the supplied archive. Existing routes, assets, festival design and demo booking behavior are retained.

- Reduced large spacing utilities in page components, including multiline JSX class attributes; retained header and bottom navigation geometry and minimum button heights.
- Removed desktop home hero forced viewport height; reduced shared page minimum height; added mobile booking input and grid safeguards.
- Added shared LogoLoader to app/loading.jsx and all 14 booking components while their booking state initializes.
- Shared RoyalBookingProgress now includes breadcrumb, compact step tracker and links to earlier steps; payment screens have breadcrumbs too. Step indicators describe route position, not verified completion.
- Removed legacy photo aspect-ratio classes from global mosaic gallery to prevent conflicts with grid dimensions.
- Compact source formatting joins safe code whitespace, normalizes JSX text according to JSX whitespace rules and compacts CSS. Multiline template strings and comments are retained when necessary; no identifier mangling. Tests and documentation remain readable.
- Updated three stale source assertions to match the supplied global gallery, hero shorthand and footer data structure. Added two tests for loader and breadcrumbs.
- Validation: 48 node tests pass; 121 source JS/JSX files parse and local imports resolve. No production build or browser/device visual test performed; dependencies are not bundled.

Run npm ci, npm run dev, npm test, and npm run build in a Node 20.9+ environment.
