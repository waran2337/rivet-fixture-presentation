# Facing Rivert fixture presentation

Open `dist/index.html` directly in Edge to present offline. The 16:9 deck includes all images, styles, and scripts in that file. Use the arrow keys or on-screen controls to change slides. Home and End jump to the first and last slides. Notes opens the current slide’s speaking points and suggested timing. The talk runs about seven minutes with time to point out details in the photos.

## Editing the deck

Install the locked dependencies with `npm ci`, run `npm run dev` to preview locally, and run `npm run build` to update the standalone HTML. Edit the financial figures, output and notes in `src/content.js`, the slide layouts in `src/SlideContent.jsx`, and the theme in `src/styles.css`.

## Evidence and backgrounds

- `Rivet Fixture Design workflow.docx` supplies the version history and V1–V4 prototype photos. The original project images supply the manual inspection photo, V2/V3 CAD views, and loaded fixture photo. The first photo in the latest upload supplies the V5 view.
- The OnlyScrews references, dates, and after-tax amounts come from the three supplied invoices. The two PLA spools at ₹1,200 each and daily shop-floor output were supplied by the project lead.
- The two decorative backgrounds were generated with built-in ImageGen. The cover prompt called for a near-black navy metal workbench with machining grooves, deep negative space on the left, and a restrained amber highlight at the far right. The approval prompt called for a near-black navy workshop abstraction with clean left and lower areas, soft diagonal metal highlights in the right third, and a restrained amber reflection. Both called for a wide, text-free composition without people, logos, or products.
