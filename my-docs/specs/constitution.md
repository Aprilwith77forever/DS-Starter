# Constitution

> The AI wrote this file from the student's chat answers of 2026-12-13 — the five Page 1: Home answers, the five Page 2: Listing Detail answers, and the choices that followed them. `my-docs/inbox/Page1-Home.md` and `my-docs/inbox/Page2-Listing Detail.md` are the kit's blank forms and are read-only for the AI, so nothing was taken from them. To change something, tell the AI in the chat.
> A missing fact is written as a question in square brackets, which the kit counts as an open question. Nothing is guessed. Every question from both pages is answered in `spec.md` → Clarifications, so 0 are open now.

## Project

- Name: Airbnb — Boutique vacation stays (the exact tab title given for Home, chosen in chat)
- In one sentence: Browsing vacation stays through the expanded search in the hero band and a grid of listing cards. (Home's own "For:" line, chosen in chat as the sentence for the whole site.)

## Audience

- Main users: guests browsing vacation stays. The documents call the visitor "the guest" throughout ("As the guest types", "clicking logs the guest in").
- What they want to do: browse vacation stays in a grid, narrow them by place with the expanded search in the hero band, open a stay, see today's escape offers and request one, mark a stay with the heart, and explore more destination categories in the footer. On a listing they want to view one stay in full — photos, listing information, the booking panel, reviews and things to know — and request it.

## Principles

1. The page is built only from the kit's parts (from: "The page uses only the kit's components: Navigation (main · 'Main navigation'), Navigation (expanded · 'Expanded Stays Navigation'), Tabs (pill), Card (default), Card (reservation), Callout (property highlight), Links, Button").
2. Every rating is a star icon immediately followed by the number, never a text form (from: "Every rating is shown as a star icon immediately followed by the number (no '4.96/5' text form)").
3. Every price reads "$ number HKD" with the per-night unit after it (from: "Every price is shown as ' $ number HKD' with the per-night unit after it").
4. Every visible message reads like a real product (from: "Every visible message on the site reads like a real product — no developer-style wording anywhere").
5. Anything the Figma design shows that the documents do not explain is asked, never guessed (from: "Rule for the AI: If the Figma design shows something people can use … and this part doesn't say what it does, don't guess. Write it as a question … and ask me with choices before building it").
6. Stated layout rules win; everything else comes from that page's Figma design (from: "For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values").
7. Colors and fonts come only from the student's Figma file through the kit's tokens (from: "Colors and fonts always come from my Figma file through the kit's tokens").
8. The same stay shows the same numbers on every page (from: "Things the pages show (all values match the Home page card)" and "The reservation card and the Home page's escape offer card A are the same card with the same numbers").
9. A page uses only the kit components its own rules list, and a listed component that no section uses is dropped rather than placed by guesswork (from: "The page uses only the kit components: …" and the student's chat choice that Callout is not used on Page 2).
10. Every spacing and size value is a multiple of 8 (8/16/24/32/48/64/80); internal padding stays smaller than the gaps between groups so related elements read as one unit without borders, and large blank space — not lines or boxes — separates sections (from: "Shared design principles (same for every page)").
11. Repeated elements (cards, rows, tabs) keep identical size, structure and corner radius so they read as the same function, and one element may intentionally break the rhythm to draw attention (from: "Shared design principles (same for every page)").
12. Typography uses only the 3 kit token tiers — title 22px, body 16px, body-sm 14px — never an arbitrary size; body text is left-aligned and centered text is only for short titles; line lengths stay within the 704px / 1120px content columns, about 45–75 characters per line (from: "Shared design principles (same for every page)").
13. Color follows 60-30-10: neutrals carry the canvas, dark text and borders carry structure, and the brand color #FF385C is reserved for actions and active states only; headings are never colored so they cannot look like links, and red stays for urgent or destructive signals (from: "Shared design principles (same for every page)").

## Voice and tone

- Like a real product, never like a developer (from: "no developer-style wording anywhere").
- Warm, place-led escape wording, as in the documented copy: "Find your escape", "Hand-picked villas and retreats in Bali, Kyoto, Santorini and beyond", "Guest favourites this season", "You won't be charged yet", "Reservation requested — the host will confirm within 24 hours."
- Short factual lines for stay data: place · area · date range · "$2,600 HKD night" · star then rating number.

## Look and feel

- Figma file (Home): https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2674-2529&m=dev — the Home page frame, confirmed by the student on 2026-12-13 and imported by the kit the same day (it replaces the earlier node 2520-1263; the import reported Added: none, Changed: none, so no color moved). Used for the color import and this link only — no page content was re-derived from it.
- Figma file (Listing Detail): https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2675-3362&m=dev — the Page 2 frame, confirmed by the student on 2026-12-13 and imported by the kit the same day (it replaces the earlier node 2520-1264; the import reported Added: none, Changed: none, so no color moved). Used for the color import and this link only — no page content was re-derived from it.
- Mood words: hand-picked · quiet · escape — taken only from the documented copy: "Hand-picked villas and retreats…", "Quiet hideaways…", "Find your escape" (chosen in chat)
- Notes from the documents:
  - The header is exactly the kit's "Main navigation" component, used without any dropdown.
  - The hero band photo is covered by a soft dark overlay so the white heading and the search fields stay readable; the "Expanded Stays Navigation" component sits centered on top of the photo, its white fields floating over the background image.
  - The stay list grid is 4 cards per row, 3 rows, directly under the hero.
  - The escape offers cards are 373px wide, side by side with a 24px gap, centered.
  - The footer tabs bar sits above the options list; only the selected tab's four option links show, laid out in one row (4 columns). Below them is the help row of four Default Links, then the last line: "© 2026 Airbnb, Inc." followed by Privacy, Settings, Terms as Default Links.
  - Stay cards follow the Default Card layout and the escape offers cards follow the Reservation Card layout from the Figma kit.
  - Measurements given: 80px side margins, 64px between sections, 24px card gap, 1120px widest content, 4 cards per row, hero about 380px tall with a 12px bottom radius.
  - Page 2: photos have 12px radius with 8px gaps; the information text column is about 704px wide with the 373px Reservation card on the right and 80px between them, and that card stays visible while scrolling within the information row — it is the only thing carrying the price, since there is no floating price window on this page; review rows show 2 reviews side by side; the header includes the kit "Drop Down" component hanging from the hamburger icon, unlike Home.
  - Colors already in the kit: 20 color primitives imported from the student's Figma file, all 16 semantic roles approved in `docs/plans/tokens.md` revision 3. Fonts already in the kit: Inter, applied by `docs/plans/typography.md` revision 9 — the same values as revision 7.

## Out of scope

- No dropdown menu anywhere in the header; the hamburger icon and the header search pill only show ("Nothing, just shows it. The real search is in the hero").
- Only the first stay card (Palm Court Pool Villa) is a link. The other 11 cards are not links and clicking them does nothing.
- The hero's Check in, Check out and Who fields are real text inputs but do not filter the grid.
- Footer tab option links, the footer help row links and the last-line links (Privacy · Settings · Terms) are shown only: "They are not clickable to other pages" and "clicking does nothing".
- Nothing is really booked or sent: the "Reserve" block only replaces the note text with "Reservation requested — the host will confirm within 24 hours."
- Nothing is saved: the heart is "Not saved after the page reloads", and the logged-in state "lasts while on the page".
- The guest favourite strip only shows the two callouts; the escape offers cards' date cells and guests cell only show their values.
- No page beyond Home and Listing Detail (/listing) is planned (chosen in chat: "Only Home and /listing").
- Page 2: the header search pill only shows, and the Drop Down menu's selections (language · currency · Help Center) do not change the page.
- Page 2: sleeping arrangement selections do not change the price.
- Page 2: the Reservation card's date cells and guests cell accept typed text but do not change the fee rows.
- Page 2: nothing is really booked — "Reserve" only replaces the note text, and that success text is not saved; reloading the page clears it. "Payments are simulated in this prototype."
- Page 2: there is no floating price window — the Reservation card alone carries the price while scrolling (chosen in chat, replacing the floating window the first Page 2 answers described).
- Page 2: the breadcrumb items "Ubud, Bali" and "Peliatan", the footer help links and the last-line links only show.
- Page 2: the kit's Callout is not used, although the student's rules line listed it (chosen in chat).
- Page 2: a review dimension that none of the 5 reviews carries — "Accuracy" — leaves the review list empty, with no message (chosen in chat).

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
