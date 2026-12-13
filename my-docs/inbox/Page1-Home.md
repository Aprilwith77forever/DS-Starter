# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

## 1\. What pages are you building?

- Page 1: Home
  - Address: /
  - Tab title: Airbnb — Boutique vacation stays
  - For: browsing vacation stays through the expanded search in the hero band and a grid of listing cards

Page 2 (Listing Detail, /listing) is documented in Page2-Listing Detail.md. No page beyond these two is planned.

## 2\. Do you have a Figma link for each page?

Page 1: Implement this design from Figma.
@https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2674-2529&m=dev>

## 3\. What sections does each page have?

**Page 1**

Home

1. Header: the kit component "Main navigation" (Navigation type="main"): Airbnb logo image "logo.png" at the far left, then the search pill, and on the right the hamburger icon and the avatar circle. No dropdown menu anywhere in the header. Logged-out state: the avatar shows the "Log in" affordance; after logging in it shows the guest initial "A" with the name "April" beside it.
2. Hero band: full-width photo background "navigation-background.jpg" (about 380px tall, 12px bottom radius) with a soft dark overlay; a white heading "Find your escape" and sub text "Hand-picked villas and retreats in Bali, Kyoto, Santorini and beyond"; centered on top of the background photo sits the kit component "Expanded Stays Navigation" (Navigation type="expanded") — its four labelled fields Where / Check in / Check out / Who plus the round search button.
3. Main area — stay list: directly under the hero band, a grid of 12 stay cards (kit Default Card), each card shows: picture, place name, area text, date range, price per night in HKD, and a star icon followed by the rating number, plus a heart icon. Only the first card (Palm Court Pool Villa) is a link; the other 11 cards are not links.
4. Escape offers strip: a centered primary Button labeled "Today's escape offers", and below it a hidden section — heading "Limited-time escape offers — book now" with 2 Reservation cards side by side, centered. Each card shows: struck original price and new price per night in HKD, a star icon followed by the rating with dot and review-count link, CHECK-IN / CHECKOUT date cells and a full-width GUESTS cell, a gradient "Reserve" block, note text "You won't be charged yet", fee rows (nights, cleaning fee, service fee, discount row in green) and a bold total row. The section is not visible on page load.
5. Guest favourite strip: heading "Guest favourites this season" with 2 highlight callouts: first callout bold lead "Poolside escapes" then text "Villas with a private pool rated 4.9 or higher."; second callout bold lead "Jungle retreats" then text "Quiet hideaways under an hour from the airport."
6. Footer — explore more destinations: heading "Explore more destinations" with a pill Tabs bar holding the four category tabs, and below the tabs a detailed options list built from the kit Links component set (Default variant). Tabs in this order: "Popular" · "Outdoors" · "Indoors" · "Travel experiences" — "Popular" starts selected and its options show first. Each tab owns four option links listed under "Things the pages show". Below the options list is a help row, also Default Links: "Help Center" · "AirCover" · "Accessibility" · "Cancelation options". Last line of the page: "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms".

**Things the pages show** (stays, menu items, products…)

Stay list — each line below is one card in the 12-card grid under the hero, in this left-to-right, top-to-bottom order:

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

Escape offers cards — shown side by side (Card A left, Card B right) inside the Escape offers section that appears under the "Today's escape offers" button after it is clicked:

- Card A: title line above the fees "Palm Court Pool Villa · Ubud, Bali" · struck "$2,900 HKD" then "$2,600 HKD night" · ★ 4.96 · "112 reviews" · CHECK-IN "Dec 18" / CHECKOUT "Dec 20" · GUESTS "6 guests" · fee rows "2 nights × $2,600 $5,200 HKD" · "Cleaning fee $480 HKD" · "Service fee $660 HKD" · discount "Dry-season discount -$560 HKD" · total "Total before taxes $5,780 HKD"
- Card B: title line above the fees "Maple Garden Machiya · Arashiyama, Kyoto" · struck "$1,700 HKD" then "$1,500 HKD night" · ★ 4.88 · "86 reviews" · CHECK-IN "Dec 5" / CHECKOUT "Dec 7" · GUESTS "4 guests" · fee rows "2 nights × $1,500 $3,000 HKD" · "Cleaning fee $300 HKD" · "Service fee $380 HKD" · discount "Early-bird discount -$340 HKD" · total "Total before taxes $3,340 HKD"

Footer tab options — shown in the options row directly under the footer Tabs bar; only the four links of the currently selected tab are visible, in the listed order:

- "Popular" tab (selected by default) shows: "Bali villas" · "Kyoto machiya" · "Santorini cliffside stays" · "Maldives lagoon villas"
- "Outdoors" tab shows: "Phuket overwater homes" · "Nusa Penida bungalows" · "Interlaken chalets" · "Jaisalmer desert domes"
- "Indoors" tab shows: "Tuscany stone houses" · "Canggu surf stays" · "Chiang Mai cabins" · "Ubud jungle retreats"
- "Travel experiences" tab shows: "Temple sunrise tours" · "Rice-terrace trekking" · "Onsen stays" · "Food tours"

Footer help row — shown as one row below the tab options list in the footer: "Help Center" · "AirCover" · "Accessibility" · "Cancelation options"

Footer last line — shown at the very bottom of the page: "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms"

## 4\. What does each section do?

**Page 1**

Home

- Header, "Main navigation", logo: Nothing, just shows it.
- Header, "Main navigation", search pill: Nothing, just shows it. The real search is in the hero.
- Header, "Main navigation", hamburger icon: Nothing, just shows it. There is no dropdown.
- Header, "Main navigation", avatar: logged out → clicking logs the guest in (the avatar becomes the signed-in state with initial "A" and name "April"); logged in → clicking logs the guest out and returns to the "Log in" affordance. State lasts while on the page.
- Hero band, "Expanded Stays Navigation", Where field: a real text input. As the guest types, the stay grid filters live to cards whose place name or area contains the text (case-insensitive). When nothing matches, the grid shows the line "No stays match your search." Clearing the field restores all 12 cards.
- Hero band, "Expanded Stays Navigation", round search button: applies the Where text the same way and scrolls the page down to the stay list.
- Hero band, "Expanded Stays Navigation", Check in / Check out / Who fields: real text inputs the guest can type into; they do not filter the grid.
- Escape offers Button "Today's escape offers": shows the escape offers section below it and the label changes to "Hide escape offers"; clicking again hides the section and restores the label.
- Escape offers cards, date cells and guests cell: Nothing, just shows the values.
- Escape offers cards, "Reserve" block: the note text "You won't be charged yet" is replaced by "Reservation requested — the host will confirm within 24 hours." Nothing is really booked.
- Stay list, the Palm Court Pool Villa card (first card): goes to /listing
- Stay list, the other 11 cards: not links, clicking does nothing.
- Stay list, heart: turns filled or empty when clicked. Not saved after the page reloads.
- Guest favourite strip: Nothing, just shows the two callouts.
- Footer, tabs: clicking a tab selects it (others return to normal) and the options list below switches to that tab's four links.
- Footer, tab option links: Nothing, just shows them. They are not clickable to other pages.
- Footer, help row links: Nothing, just shows them.
- Footer, last line: "© 2026 Airbnb, Inc." with "Privacy" · "Settings" · "Terms" shown as Default Links; clicking does nothing.

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5\. Do you have design rules?

- Left and right page margin: 80px
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4
- Other rules: The header is exactly the kit's "Main navigation" component, used without any dropdown. The hero band photo is covered by a soft dark overlay so the white heading and the search fields stay readable; the "Expanded Stays Navigation" component sits centered on top of the photo (its white fields float over the background image). The stay list grid is 4 cards per row, 3 rows, directly under the hero. The escape offers cards are 373px wide, side by side with a 24px gap, centered. The footer tabs bar sits above the options list; only the selected tab's four option links show, laid out in one row (4 columns). Below them is the help row of four Default Links, then the last line: "© 2026 Airbnb, Inc." followed by Privacy, Settings, Terms as Default Links. Every rating is shown as a star icon immediately followed by the number (no "4.96/5" text form). Every price is shown as " $ number HKD" with the per-night unit after it. The page uses only the kit's components: Navigation (main · "Main navigation"), Navigation (expanded · "Expanded Stays Navigation"), Tabs (pill), Card (default), Card (reservation), Callout (property highlight), Links, Button. Stay cards follow the Default Card layout and the escape offers cards follow the Reservation Card layout from the Figma kit. Every visible message on the site reads like a real product — no developer-style wording anywhere.
- Shared design principles (same for every page): every spacing and size value is a multiple of 8 (8/16/24/32/48/64/80). Internal padding stays smaller than the gaps between groups, so related elements read as one unit without borders; large blank space separates sections instead of lines or boxes. Repeated elements (cards, rows, tabs) keep identical size, structure and corner radius so they read as the same function; one element may intentionally break the rhythm to draw attention. Typography uses only the 3 tiers from the kit tokens — title 22px, body 16px, body-sm 14px — never an arbitrary size; body text is left-aligned, centered text only for short titles. Line lengths stay within the 704px/1120px content columns (about 45–75 characters per line). Color follows 60-30-10: neutrals carry the canvas, dark text and borders carry structure, and brand color (#FF385C) is reserved for actions and active states only; headings are never colored so they cannot look like links; red stays for urgent or destructive signals.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.