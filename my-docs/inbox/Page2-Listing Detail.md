# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

## 1\. What pages are you building?

- Page 2: Listing Detail
  - Address: /listing
  - Tab title: Palm Court Pool Villa · Airbnb
  - For: viewing one Bali vacation stay in full — photos, listing info, booking panel, reviews and things to know

Page 1 (Home) is documented in Page1-Home.md. No page beyond Home and Listing Detail is planned.

## 2\. Do you have a Figma link for each page?

Page 2: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2675-3362&m=dev>

## 3\. What sections does each page have?

**Page 2**

1. Header: the kit component "Main navigation" (Navigation type="main") — Airbnb logo image "logo.png" at the far left, then the search pill, and on the right the hamburger icon and the avatar circle. Unlike the Home page, this Main navigation includes the kit "Drop Down" component: it hangs from the hamburger icon.
2. Photo grid (top of the page under the header): one large photo on the left "detail-house-front.png" (about 2/3 width); on the right a 2×2 grid of 4 smaller photos: top-left "detail-living-room.png", top-right "detail-bedroom.png", bottom-left "detail-kitchen.png", bottom-right "detail-bathroom.png". The bottom-right photo carries a "Show all photos" button in its bottom-right corner. All photos have 12px radius with 8px gaps.
3. Information row (below the photo grid): left text column, top to bottom:
   Name: "Palm Court Pool Villa"
   Location: "Entire pool villa in Ubud, Bali · Peliatan" and sub text "8 guests · 4 bedrooms · 5 beds · 3 baths"
   Rating: star icon + "4.96 · 112 reviews" with a "See all reviews" link beside it
   Price: struck "$2,900 HKD" next to "$2,600 HKD night"
   Host: avatar "users-icon4.png", "Hosted by Wayan · Superhost · 6 years of hosting", and a "Message host" link
   Description: "A private pool villa set in a walled garden on the edge of the rice fields. The courtyard opens from the living room to a 12-metre lap pool, and the upper terrace looks across the jungle canopy to the river valley."
   Sleeping arrangements: heading "Sleeping arrangements", 4 selectable room-type options listed vertically: "Bedroom 1 — 1 king bed" · "Bedroom 2 — 2 single beds" · "Bedroom 3 — 1 queen bed" · "Living area — 1 sofa bed"
   Location: heading "Where you'll be", text "Peliatan, Ubud — 15 minutes to Ubud centre by scooter." and a "Open in Google Maps" link
   Right column beside the text column: a Reservation card (kit Card type="reservation"): struck "$2,900 HKD" next to "$2,600 HKD night", star icon "4.96" with dot and "112 reviews", CHECK-IN "Dec 18" / CHECKOUT "Dec 20", GUESTS "6 guests", gradient "Reserve" block, note "You won't be charged yet", fee rows "2 nights × $2,600 $5,200 HKD" · "Cleaning fee $480 HKD" · "Service fee $660 HKD" · "Dry-season discount -$560 HKD", bold total "Total before taxes $5,780 HKD". The card stays visible while scrolling within the information row.
4. Reviews section (below the information row, main area): heading star icon + "4.96 · Overall rating". Row one: left a Review scale with 6 rows "Cleanliness 4.9" · "Accuracy 5.0" · "Check-in 4.9" · "Communication 4.9" · "Location 4.8" · "Value 4.9"; to the right of the scale, 6 multi-select Buttons (one per dimension): "Cleanliness" · "Accuracy" · "Check-in" · "Communication" · "Location" · "Value". Below the scale and buttons, review rows — 2 reviews per row, each row shows avatar, name, date, star icon + number, a dimension tag, and body:
   "Mei" · "November 2026" · ★ 5 · tag "Cleanliness" · body "The pool courtyard is exactly like the photos — we spent the whole sunset on the deck. Kitchen is properly equipped for cooking for a group." · avatar "users-icon1.png"
   "Daniel" · "October 2026" · ★ 5 · tag "Check-in" · body "Wayan left us a welcome offering and clear gate instructions. Quiet at night, jungle sounds in the morning." · avatar "users-icon2.png"
   "Sofia" · "October 2026" · ★ 4 · tag "Location" · body "Lovely escape, only downside is you really need a scooter or car — the nearest café is a 10-minute drive." · avatar "users-icon3.png"
   "Aiko" · "September 2026" · ★ 5 · tag "Value" · body "Booked for a birthday trip and it was perfect — the BBQ deck and pool lights at night are magical." · avatar "users-icon5.png"
   "Tom" · "September 2026" · ★ 5 · tag "Communication" · body "Spotless villa, friendly staff, and the gate code arrived early. Would return." · avatar "users-icon6.png"
   Below the rows a "Show all 112 reviews" button.
5. Things to know section: heading "Things to know", 4 items listed vertically: "Check-in time" with text "After 3:00 pm. Self check-in with a gate code sent the day before."; "Booking conditions" with text "Free cancellation for 48 hours. Payments are simulated in this prototype." and a "See more" link; "House rules" with text "No smoking indoors. No parties. Pool open 7:00 am–10:00 pm." and a "See more" link; "Safety & property details" with text "Smoke alarms, first-aid kit and a pool depth marker are on site."
6. Footer: first line a breadcrumb "Airbnb > Ubud, Bali > Peliatan", built from Links (Default). Below it a help row of Links (kit Links component, Default): "Help Center" · "AirCover" · "Cancellation options" · "Report this listing". Last line: "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms".

**Things the pages show** (all values match the Home page card)

Listing identity — shown at the top of the information column: "Palm Court Pool Villa" · "Ubud, Bali · Peliatan" · ★ 4.96 · 112 reviews · $2,600 HKD night (struck $2,900 HKD). Same name and rating as the Home card that uses "detail-house-front.png".

Reservation card data — shown in the right column beside the text: dates Dec 18 / Dec 20, 6 guests, fees $5,200 / $480 / $660 / -$560, total $5,780 HKD.

Photo overlay order — shown in the full-screen overlay, in the grid order: detail-house-front.png · detail-living-room.png · detail-bedroom.png · detail-kitchen.png · detail-bathroom.png (5 photos).

"See more" lines — shown when the link is clicked, 2 lines each:

- "Booking conditions" → "A refundable security deposit of $800 HKD is required, returned within 7 days after checkout." and "Main guests must be 18 or older; children are welcome."
- "House rules" → "Quiet hours are 10:00 pm to 8:00 am." and "Extra guests are not allowed without asking the host first."

## 4\. What does each section do?

**Page 2**

- Header, "Main navigation", logo: goes to /
- Header, "Main navigation", hamburger icon: opens the Drop Down menu (language · currency · Help Center options); clicking it again closes. Selections do not change the page. The menu's exact item labels come from the Figma design.
- Header, "Main navigation", search pill: Nothing, just shows it.
- Header, "Main navigation", avatar: logged out → clicking logs the guest in (initial "A" with the name "April"); logged in → clicking logs out. State lasts while on the page.
- Photo grid, "Show all photos": opens a full-screen overlay showing all 5 photos in sequence, in the grid order, with a close icon; closing returns to the page.
- Information, "See all reviews" link: scrolls to the Reviews section.
- Information, "Message host" link: the link text changes to "Message sent — Wayan usually replies within an hour." and stays that way while on the page.
- Information, sleeping arrangement options: Buttons — the clicked option becomes selected (highlighted), the others return to normal. Selections do not change the price.
- Information, "Open in Google Maps": opens Google Maps for "Palm Court Pool Villa, Ubud, Bali" in a new tab; the page itself stays.
- Reservation card, date cells and guests cell: real text inputs the guest can type into; they do not change the fee rows.
- Reservation card, "Reserve" block: the note "You won't be charged yet" is replaced by "Reservation requested — Wayan will confirm within 24 hours." The success text is not saved — reloading the page clears it.
- Reservation card while scrolling: the card stays visible within the information row and is the only thing carrying the price. There is no floating price window on this page.
- Reviews, dimension Buttons: multi-select — several can be on at once. Selected buttons are highlighted and the review list below shows only reviews tagged with a selected dimension; when none are selected, all reviews show. When a selected dimension matches no review ("Accuracy"), the list is empty and shows no message.
- Reviews, "Show all 112 reviews": shows a message under the button: "Showing 5 of 112 reviews in this prototype."
- Things to know, each "See more" link: expands to show 2 more lines of text and the label changes to "See less"; clicking again collapses.
- Footer, breadcrumb "Airbnb": goes to /; "Ubud, Bali" and "Peliatan": Nothing, just show them.
- Footer, help links and last-line links: Nothing, just show them.
- All feedback text reads like a real product; no developer-style wording anywhere on the site.

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5\. Do you have design rules?

- Left and right page margin: 80px
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: The information text column is about 704px wide and the Reservation card is 373px wide on the right, with 80px between them; review rows show 2 reviews side by side.
- Other rules: Photos have 12px radius with 8px gaps. Every price shows as " $ number HKD"; every rating is a star icon immediately followed by the number. There is no floating price window on this page — the reservation card alone carries the price while scrolling. The page uses only the kit components: Main navigation (with Drop Down), Card (reservation), Review (scale + row), Buttons, Links. The reservation card and the Home page's escape offer card A are the same card with the same numbers.
- Shared design principles (same for every page): every spacing and size value is a multiple of 8 (8/16/24/32/48/64/80). Internal padding stays smaller than the gaps between groups, so related elements read as one unit without borders; large blank space separates sections instead of lines or boxes. Repeated elements (cards, rows, tabs) keep identical size, structure and corner radius so they read as the same function; one element may intentionally break the rhythm to draw attention. Typography uses only the 3 tiers from the kit tokens — title 22px, body 16px, body-sm 14px — never an arbitrary size; body text is left-aligned, centered text only for short titles. Line lengths stay within the 704px/1120px content columns (about 45–75 characters per line). Color follows 60-30-10: neutrals carry the canvas, dark text and borders carry structure, and brand color (#FF385C) is reserved for actions and active states only; headings are never colored so they cannot look like links; red stays for urgent or destructive signals.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.