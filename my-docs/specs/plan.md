# Plan

> The AI wrote this file from `spec.md`, `constitution.md` and the student's chat answers of 2026-12-13 (Page 1: Home and Page 2: Listing Detail). To change something, tell the AI in the chat.
> HOW we build it: the Storybook design system and the website pages. When you ask for your website, the AI uses the Website part below to write the page plan (`docs/plans/pages/<Site>.md`).
> Copy is quoted exactly as the student wrote it. A missing fact is written as a question in square brackets, which the kit counts as an open question; nothing is guessed, and 0 are open now.

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2674-2529&m=dev (Home page frame — confirmed by the student on 2026-12-13, replacing the earlier 2520-1263) and https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2675-3362&m=dev (Listing Detail page frame — confirmed by the student on 2026-12-13, replacing the earlier 2520-1264)
- Mood words: hand-picked · quiet · escape (chosen in chat; taken only from the documented copy: "Hand-picked villas and retreats…", "Quiet hideaways…", "Find your escape")

### Token intent

- Main action: the kit's primary role, used by the round search button in the "Expanded Stays Navigation" and by the primary Button "Today's escape offers" / "Hide escape offers". The "Reserve" block on the Reservation cards is a gradient: Figma sent no value for Gradient 01, 02 or 03, so that gradient comes from the Card part's own design read, as `docs/plans/tokens.md` records, and not from a token.
- Text: Inter, applied by `docs/plans/typography.md` revision 9 — body 16px and 14px, title 22px, weights 400 / 500 / 600, normal leading 1.3333. The hero heading and sub text are white on the photo, so they depend on the overlay below.
- Notes from the documents:
  - Colors are already in the kit: 20 primitives imported from the student's Figma file, all 16 semantic roles approved in `docs/plans/tokens.md` revision 3. That plan records two gaps that stay open: the file has no amber, so `warning` repeats #FF385C; and `Shade 02 - 5%` / `Shade 02 - 30%` both reach `src/tokens/tokens.css` as solid #222222 because the generator dropped their alpha.
  - The hero's "soft dark overlay" cannot come from a translucent token, so it is read from the Home frame's own Figma design when the page is built (chosen in chat). No token is invented for it, and the dropped-alpha #222222 primitives stay unused.
  - The documents say the escape offers discount row is green. Which token that green is comes from the Reservation Card part's Figma design read, not from this plan.
  - Measurements the documents state: 80px left and right page margin, 64px between sections, 24px between cards, 1120px widest content, 4 cards in one row, hero photo about 380px tall with a 12px bottom radius, escape offers cards 373px wide with a 24px gap, centered. Every other spacing or size comes from the Home page's Figma design.

### Shared design principles (every page)

From the student's rules, identical on both pages:

- Spacing and size: every value is a multiple of 8 — 8 / 16 / 24 / 32 / 48 / 64 / 80. Internal padding stays smaller than the gaps between groups, so related elements read as one unit without borders; large blank space separates sections instead of lines or boxes.
- Rhythm: repeated elements (cards, rows, tabs) keep identical size, structure and corner radius so they read as the same function; one element may intentionally break the rhythm to draw attention.
- Typography: only the 3 tiers from the kit tokens — title 22px, body 16px, body-sm 14px — never an arbitrary size. Body text is left-aligned; centered text is only for short titles. Those are exactly the approved `--text-title`, `--text-body-1` and `--text-body-2` values in `docs/plans/typography.md` revision 9, so this rule needs no new token.
- Line length: within the 704px and 1120px content columns, about 45–75 characters per line.
- Color, 60-30-10: neutrals carry the canvas, dark text and borders carry structure, and the brand color is reserved for actions and active states only. Headings are never colored, so they cannot look like links. Red stays for urgent or destructive signals. The brand color #FF385C is the imported `primary-02` primitive, already bound to the `primary` role in `docs/plans/tokens.md` revision 3.

### Parts

All parts below already exist in the kit (`node scripts/catalog-cli.mjs`): Navigation, Card, Callout, Tabs, Link and Button are `approved_scope`; Icon and Text are starter parts. No new part is needed, so no "Build PART" step is planned. The variants the documents name were checked in the kit's source: `Card type="default" | "sleep" | "reservation"` (Reservation Card is 373×532, Figma 238:2383) and `Callout type="highlight" | "cancelation"` (highlight is Figma "Property 1=Property Highlight", 349×86, with a semibold lead plus the regular remainder).

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation, type="main" ("Main navigation") | Header bar: logo image "logo.png" far left, search pill, then hamburger icon and avatar circle on the right. No dropdown anywhere | Story 7 · FR-002, FR-003, FR-004 |
| Navigation, type="expanded" ("Expanded Stays Navigation") | Hero search centered on the photo: Where / Check in / Check out / Who plus the round search button | Story 2 · FR-006, FR-007, FR-008, FR-009 |
| Card, type="default" | The 12 stay cards: picture, place name, area text, date range, price per night in HKD, star + rating number, heart icon | Stories 1, 3, 6 · FR-010, FR-011, FR-012, FR-023 |
| Card, type="reservation" | The 2 escape offers cards, 373px wide, side by side with a 24px gap, centered | Stories 4, 8 · FR-015, FR-016, FR-017 |
| Callout, type="highlight" (property highlight) | The 2 guest favourite callouts: bold lead then text | FR-018 |
| Tabs, pill | Footer category tabs: "Popular" · "Outdoors" · "Indoors" · "Travel experiences" | Story 5 · FR-019, FR-020 |
| Link, Default variant | Footer tab option links, the review-count link on each escape offers card, the help row and the last line "Privacy" · "Settings" · "Terms" | Story 5 · FR-015, FR-019, FR-020, FR-021, FR-022 |
| Button, primary | "Today's escape offers" / "Hide escape offers", centered | Story 4 · FR-013, FR-014 |
| Icon (starter) | The star icon immediately before every rating number, and the heart icon on each stay card | Stories 1, 6 · FR-012, FR-023 |
| Text (starter) | Headings and static text: "Find your escape" and its sub text, the section headings, the empty-result line "No stays match your search.", "© 2026 Airbnb, Inc." | Stories 1, 2, 4, 5 · FR-005, FR-007, FR-018, FR-019, FR-022 |
| Review (scale + row) | Listing Detail: the 6-row rating scale and the 5 written review rows (avatar, name, date, star + number, dimension tag, body) | Story 11 · FR-041 |
| Dropdown (starter, the student's "Drop Down") | Listing Detail header: the menu hanging from the hamburger icon (language · currency · Help Center options); its item labels come from the Figma design of node 2675-3362 | Story 13 · FR-028, FR-030 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Airbnb — Boutique vacation stays | browsing vacation stays through the expanded search in the hero band and a grid of listing cards | Stories 1–8 · FR-001…FR-026 |
| ListingDetail | /listing | Palm Court Pool Villa · Airbnb | viewing one Bali vacation stay in full — photos, listing info, booking panel, reviews and things to know | Stories 9–13 · FR-027…FR-051 |

- The route is /listing (chosen in chat): the Page 2 answers wrote "Address: /", which is already Home's address, and Home's first stay card links to /listing.
- No page beyond these two is planned (chosen in chat: "Only Home and /listing").
- "ListingDetail" is the PascalCase one-word form this template requires for the student's page name "Listing Detail"; the route stays /listing.

### Sections and copy

#### Home (/)

Top-to-bottom order, as documented. Space between sections is 64px; the page margin is 80px left and right; the widest content is 1120px.

| Section | Parts | Copy (exact words) |
|---|---|---|
| 1. Header | Navigation (main), Icon | Logo image "logo.png" at the far left, then the search pill, and on the right the hamburger icon and the avatar circle. No dropdown menu anywhere in the header. Logged-out state: the avatar shows the "Log in" affordance; logged in: the guest initial "A" with the name "April" beside it. |
| 2. Hero band | Navigation (expanded), Text | Background photo "navigation-background.jpg", full width, about 380px tall, 12px bottom radius, with a soft dark overlay. White heading "Find your escape" and sub text "Hand-picked villas and retreats in Bali, Kyoto, Santorini and beyond". Centered on top of the photo: the four labelled fields "Where" / "Check in" / "Check out" / "Who" plus the round search button. |
| 3. Main area — stay list | Card (default) ×12, Icon, Text | 12 stay cards in a grid of 4 per row, 3 rows, directly under the hero band. Each card: picture, place name, area text, date range, price per night in HKD, star icon then the rating number, and a heart icon. Card content is the stay data below. When nothing matches the Where text, the grid shows "No stays match your search." |
| 4. Escape offers strip | Button (primary), Card (reservation) ×2, Text, Link | Centered primary Button "Today's escape offers". Hidden until it is clicked — heading "Limited-time escape offers — book now" with 2 Reservation cards side by side, centered. Each card: struck original price and new price per night in HKD, star icon then the rating with dot and review-count link, CHECK-IN / CHECKOUT date cells and a full-width GUESTS cell, a gradient "Reserve" block, note text "You won't be charged yet", fee rows (nights, cleaning fee, service fee, discount row in green) and a bold total row, with its title line above the fees. After "Reserve" is clicked the note text becomes "Reservation requested — the host will confirm within 24 hours." While open, the button label is "Hide escape offers". Card content is the escape offers data below. |
| 5. Guest favourite strip | Callout (highlight) ×2, Text | Heading "Guest favourites this season" with 2 highlight callouts: first the bold lead "Poolside escapes" then "Villas with a private pool rated 4.9 or higher."; second the bold lead "Jungle retreats" then "Quiet hideaways under an hour from the airport." |
| 6. Footer — explore more destinations | Text, Tabs (pill), Link (Default) | Heading "Explore more destinations" with a pill Tabs bar holding "Popular" · "Outdoors" · "Indoors" · "Travel experiences" — "Popular" starts selected and its options show first. Below the tabs, the options list of the selected tab's four links, in one row (4 columns). Below that, the help row "Help Center" · "AirCover" · "Accessibility" · "Cancelation options". Last line of the page: "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms". |

**Stay data — each line is one card in the 12-card grid, in this left-to-right, top-to-bottom order.** Every picture named here exists in `my-assets/images/`.

- Palm Court Pool Villa · Ubud, Bali · Dec 18–20 · $2,600 HKD night · ★ 4.96 · picture detail-house-front.png — this is the linked card (first card, top-left), goes to /listing
- Maple Garden Machiya · Arashiyama, Kyoto · Dec 5–7 · $1,500 HKD night · ★ 4.88 · picture house-front.jpg
- Cliffside White Villa · Oia, Santorini · Nov 21–23 · $2,100 HKD night · ★ 4.91 · picture interior-lounge.jpg
- Rainforest Canopy Cabin · Chiang Mai · Dec 12–14 · $1,200 HKD night · ★ 4.79 · picture modern-house.jpg
- Oceanfront Stilt House · Phuket · Nov 18–20 · $3,300 HKD night · ★ 4.94 · picture living-falt.jpg
- Sunlit Garden Suite · Canggu, Bali · Dec 1–3 · $1,700 HKD night · ★ 4.82 · picture interior-room.jpg
- Marble Lagoon Villa · Maldives · Dec 8–10 · $4,500 HKD night · ★ 4.99 · picture interior-falt.jpg
- Quiet Bamboo Studio · Sidemen, Bali · Nov 25–27 · $980 HKD night · ★ 4.87 · picture bedroom.jpg
- Coral Bay Bungalow · Nusa Penida, Bali · Dec 15–17 · $1,350 HKD night · ★ 4.83 · picture house-exterior.jpg
- Vineyard Stone House · Tuscany, Italy · Jan 4–6 · $2,400 HKD night · ★ 4.90 · picture house-yard.jpg
- Alpine Lake Chalet · Interlaken, Switzerland · Jan 11–13 · $2,800 HKD night · ★ 4.93 · picture interior-sofa.jpg
- Desert Dome Retreat · Jaisalmer, India · Jan 18–20 · $860 HKD night · ★ 4.77 · picture house-large.jpg

Hero background photo: navigation-background.jpg. Header logo image: logo.png.

**Escape offers data — shown side by side (Card A left, Card B right) inside the section that appears under the "Today's escape offers" button after it is clicked.**

- Card A: title line above the fees "Palm Court Pool Villa · Ubud, Bali" · struck "$2,900 HKD" then "$2,600 HKD night" · ★ 4.96 · "112 reviews" · CHECK-IN "Dec 18" / CHECKOUT "Dec 20" · GUESTS "6 guests" · fee rows "2 nights × $2,600 $5,200 HKD" · "Cleaning fee $480 HKD" · "Service fee $660 HKD" · discount "Dry-season discount -$560 HKD" · total "Total before taxes $5,780 HKD"
- Card B: title line above the fees "Maple Garden Machiya · Arashiyama, Kyoto" · struck "$1,700 HKD" then "$1,500 HKD night" · ★ 4.88 · "86 reviews" · CHECK-IN "Dec 5" / CHECKOUT "Dec 7" · GUESTS "4 guests" · fee rows "2 nights × $1,500 $3,000 HKD" · "Cleaning fee $300 HKD" · "Service fee $380 HKD" · discount "Early-bird discount -$340 HKD" · total "Total before taxes $3,340 HKD"

**Footer tab options — only the four links of the currently selected tab are visible, in the listed order.**

- "Popular" tab (selected by default) shows: "Bali villas" · "Kyoto machiya" · "Santorini cliffside stays" · "Maldives lagoon villas"
- "Outdoors" tab shows: "Phuket overwater homes" · "Nusa Penida bungalows" · "Interlaken chalets" · "Jaisalmer desert domes"
- "Indoors" tab shows: "Tuscany stone houses" · "Canggu surf stays" · "Chiang Mai cabins" · "Ubud jungle retreats"
- "Travel experiences" tab shows: "Temple sunrise tours" · "Rice-terrace trekking" · "Onsen stays" · "Food tours"
- Help row, one row below the tab options list: "Help Center" · "AirCover" · "Accessibility" · "Cancelation options"
- Last line, at the very bottom of the page: "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms"

#### Listing Detail (/listing)

Top-to-bottom order, as documented. Space between sections is 64px; the page margin is 80px left and right; the widest content is 1120px. There is no floating price window on this page — the Reservation card alone carries the price while scrolling (chosen in chat).

| Section | Parts | Copy (exact words) |
|---|---|---|
| 1. Header | Navigation (main), Dropdown, Icon | Logo image "logo.png" at the far left, then the search pill, and on the right the hamburger icon and the avatar circle. Unlike the Home page, this Main navigation includes the kit "Drop Down" component: it hangs from the hamburger icon (language · currency · Help Center options; the exact labels come from the Figma design of node 2675-3362). Logged-out state: the avatar shows the "Log in" affordance; logged in: the guest initial "A" with the name "April" beside it. |
| 2. Photo grid | Button, Text | One large photo on the left "detail-house-front.png" (about 2/3 width); on the right a 2×2 grid of 4 smaller photos: top-left "detail-living-room.png", top-right "detail-bedroom.png", bottom-left "detail-kitchen.png", bottom-right "detail-bathroom.png". The bottom-right photo carries a "Show all photos" button in its bottom-right corner. All photos have 12px radius with 8px gaps. |
| 3. Information row — left text column | Text, Link, Button, Icon | "Palm Court Pool Villa" · "Entire pool villa in Ubud, Bali · Peliatan" · "8 guests · 4 bedrooms · 5 beds · 3 baths" · star icon + "4.96 · 112 reviews" · "See all reviews" · struck "$2,900 HKD" next to "$2,600 HKD night" · host avatar "users-icon4.png" · "Hosted by Wayan · Superhost · 6 years of hosting" · "Message host", which becomes "Message sent — Wayan usually replies within an hour." · description "A private pool villa set in a walled garden on the edge of the rice fields. The courtyard opens from the living room to a 12-metre lap pool, and the upper terrace looks across the jungle canopy to the river valley." · "Sleeping arrangements" with "Bedroom 1 — 1 king bed" · "Bedroom 2 — 2 single beds" · "Bedroom 3 — 1 queen bed" · "Living area — 1 sofa bed" · "Where you'll be" with "Peliatan, Ubud — 15 minutes to Ubud centre by scooter." · "Open in Google Maps" |
| 4. Information row — right column | Card (reservation) | The Reservation card, 373px wide, about 704px of text column on its left with 80px between them; it stays visible while scrolling within the information row. Its content is the reservation data below. |
| 5. Reviews | Review (scale + row), Button, Icon, Text | Heading: star icon + "4.96 · Overall rating". Row one: left a Review scale with 6 rows "Cleanliness 4.9" · "Accuracy 5.0" · "Check-in 4.9" · "Communication 4.9" · "Location 4.8" · "Value 4.9"; to the right of the scale, 6 multi-select Buttons "Cleanliness" · "Accuracy" · "Check-in" · "Communication" · "Location" · "Value". Below: the 5 documented review rows, 2 reviews per row. Then the button "Show all 112 reviews" and its message "Showing 5 of 112 reviews in this prototype." |
| 6. Things to know | Text, Link | Heading "Things to know" with 4 items listed vertically: "Check-in time" — "After 3:00 pm. Self check-in with a gate code sent the day before."; "Booking conditions" — "Free cancellation for 48 hours. Payments are simulated in this prototype." plus "See more"; "House rules" — "No smoking indoors. No parties. Pool open 7:00 am–10:00 pm." plus "See more"; "Safety & property details" — "Smoke alarms, first-aid kit and a pool depth marker are on site." |
| 7. Footer | Link (Default), Text | First line a breadcrumb "Airbnb > Ubud, Bali > Peliatan", built from Links (Default) with ">" separators. Below it a help row of Links (Default): "Help Center" · "AirCover" · "Cancellation options" · "Report this listing". Last line: "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms". |

**Reservation card data — shown in the right column beside the text. The same card and the same numbers as Home's escape offer Card A.**

- Struck "$2,900 HKD" next to "$2,600 HKD night" · ★ 4.96 · "112 reviews" · CHECK-IN "Dec 18" / CHECKOUT "Dec 20" · GUESTS "6 guests" · gradient "Reserve" block · note "You won't be charged yet", which becomes "Reservation requested — Wayan will confirm within 24 hours." · fee rows "2 nights × $2,600 $5,200 HKD" · "Cleaning fee $480 HKD" · "Service fee $660 HKD" · "Dry-season discount -$560 HKD" · bold total "Total before taxes $5,780 HKD"

**Review rows — shown 2 per row below the scale and buttons, in this order.**

- "Mei" · "November 2026" · ★ 5 · tag "Cleanliness" · body "The pool courtyard is exactly like the photos — we spent the whole sunset on the deck. Kitchen is properly equipped for cooking for a group." · avatar "users-icon1.png"
- "Daniel" · "October 2026" · ★ 5 · tag "Check-in" · body "Wayan left us a welcome offering and clear gate instructions. Quiet at night, jungle sounds in the morning." · avatar "users-icon2.png"
- "Sofia" · "October 2026" · ★ 4 · tag "Location" · body "Lovely escape, only downside is you really need a scooter or car — the nearest café is a 10-minute drive." · avatar "users-icon3.png"
- "Aiko" · "September 2026" · ★ 5 · tag "Value" · body "Booked for a birthday trip and it was perfect — the BBQ deck and pool lights at night are magical." · avatar "users-icon5.png"
- "Tom" · "September 2026" · ★ 5 · tag "Communication" · body "Spotless villa, friendly staff, and the gate code arrived early. Would return." · avatar "users-icon6.png"

"Accuracy" is the only dimension none of the 5 reviews carries, so selecting it alone empties the list and shows no message (chosen in chat).

**"See more" lines (chosen in chat).**

- "Booking conditions" → line 1: "A refundable security deposit of $800 HKD is required, returned within 7 days after checkout." · line 2: "Main guests must be 18 or older; children are welcome."
- "House rules" → line 1: "Quiet hours are 10:00 pm to 8:00 am." · line 2: "Extra guests are not allowed without asking the host first."

**Listing identity — shown at the top of the information column; all values match the Home page card that uses "detail-house-front.png".**

- "Palm Court Pool Villa" · "Ubud, Bali · Peliatan" · ★ 4.96 · 112 reviews · $2,600 HKD night (struck $2,900 HKD)

**Pictures — all named files exist in `my-assets/images/`.**

- Photos, in overlay order: detail-house-front.png, detail-living-room.png, detail-bedroom.png, detail-kitchen.png, detail-bathroom.png
- Avatars: users-icon4.png (host Wayan) · users-icon1.png, users-icon2.png, users-icon3.png, users-icon5.png, users-icon6.png (the 5 reviews) · logo.png (header)

### Data and actions

All data is demo data written from the documented lines above: no backend, no real search service, no real booking and no real login.

- Hero, Where field: a real text input. As the guest types, the stay grid filters live to cards whose place name or area contains the text (case-insensitive). When nothing matches, the grid shows "No stays match your search." Clearing the field restores all 12 cards.
- Hero, round search button: applies the Where text the same way and scrolls the page down to the stay list.
- Hero, Check in / Check out / Who fields: real text inputs the guest can type into; they do not filter the grid.
- Header, logo and search pill: nothing, just shows them. The real search is in the hero.
- Header, hamburger icon: nothing, just shows it. There is no dropdown.
- Header, avatar: logged out → clicking logs the guest in (the avatar becomes the signed-in state with initial "A" and name "April"); logged in → clicking logs the guest out and returns to the "Log in" affordance. State lasts while on the page.
- Escape offers Button "Today's escape offers": shows the escape offers section below it and the label changes to "Hide escape offers"; clicking again hides the section and restores the label.
- Escape offers cards, date cells and guests cell: nothing, just shows the values.
- Escape offers cards, "Reserve" block: the note text "You won't be charged yet" is replaced by "Reservation requested — the host will confirm within 24 hours." Demo message only.
- Stay list, the Palm Court Pool Villa card (first card): goes to /listing.
- Stay list, the other 11 cards: not links, clicking does nothing.
- Stay list, heart: turns filled or empty when clicked. Not saved after the page reloads.
- Guest favourite strip: nothing, just shows the two callouts.
- Footer, tabs: clicking a tab selects it (others return to normal) and the options list below switches to that tab's four links.
- Footer, tab option links: nothing, just shows them. They are not clickable to other pages.
- Footer, help row links: nothing, just shows them.
- Footer, last line: "© 2026 Airbnb, Inc." with "Privacy" · "Settings" · "Terms" shown as Default Links; clicking does nothing.
Listing Detail (/listing) — all data is demo data written from the documented lines above: no backend, no real booking, no real messaging, nothing saved.

- Header, logo: goes to "/".
- Header, hamburger icon: opens the kit "Drop Down" menu (language · currency · Help Center options); clicking it again closes it. Selections do not change the page. The menu's exact item labels come from the Figma design of node 2675-3362.
- Header, search pill: nothing, just shows it.
- Header, avatar: logged out → clicking logs the guest in (initial "A" with the name "April"); logged in → clicking logs out. State lasts while on the page.
- Photo grid, "Show all photos": opens a full-screen overlay showing all 5 photos in sequence, in the grid order, with a close icon; closing returns to the page.
- Information, "See all reviews" link: scrolls to the Reviews section.
- Information, "Message host" link: the link text changes to "Message sent — Wayan usually replies within an hour." and stays that way while on the page. Demo message; nothing is sent.
- Information, sleeping arrangement options: Buttons — the clicked option becomes selected (highlighted), the others return to normal. Selections do not change the price.
- Information, "Open in Google Maps": opens Google Maps for "Palm Court Pool Villa, Ubud, Bali" in a new tab; the page itself stays. The only action that leaves the site.
- Reservation card, date cells and guests cell: real text inputs the guest can type into; they do not change the fee rows.
- Reservation card, "Reserve" block: the note "You won't be charged yet" is replaced by "Reservation requested — Wayan will confirm within 24 hours." Demo message; nothing is booked and reloading clears it.
- Reservation card while scrolling: the card stays visible within the information row and is the only thing carrying the price. There is no floating price window on this page (chosen in chat).
- Reviews, dimension Buttons: multi-select — several can be on at once. Selected buttons are highlighted and the review list below shows only reviews tagged with a selected dimension; when none is selected all reviews show; when a selected dimension matches no review the list is empty and shows no message.
- Reviews, "Show all 112 reviews": shows the message "Showing 5 of 112 reviews in this prototype." under the button.
- Things to know, each "See more" link: expands to show its 2 documented lines and the label changes to "See less"; clicking again collapses it.
- Footer, breadcrumb "Airbnb": goes to "/"; "Ubud, Bali" and "Peliatan": nothing, just show them.
- Footer, help links and last-line links: nothing, just show them.

- Rule carried from the documents: if the Figma design shows something people can use and these specs do not say what it does, the AI writes it as a question and asks before building it. "Leave it out for now" is a fine answer.
