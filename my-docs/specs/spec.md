# Spec: Airbnb — Boutique vacation stays

> The AI wrote this file from the student's chat answers of 2026-12-13 — the five Page 1: Home answers and, later the same day, the five Page 2: Listing Detail answers plus the choices that followed them. `my-docs/inbox/Page1-Home.md` and `my-docs/inbox/Page2-Listing Detail.md` are the kit's blank forms and are read-only for the AI, so nothing was taken from them. To change something, tell the AI in the chat.
> WHAT the website does and WHY — not how it is built. Page copy is quoted exactly as the student wrote it.
> Priorities are the AI's reading of the documents: the documents give no ranking, so what the page must show or do to be the documented Home page is P1, and a state that is not saved and changes nothing else on the page is P2. Tell the AI in the chat to change any of them.

## User stories

### Story 1 — Browse the stay list (Priority: P1)

As a guest, I want to see the documented stays in a grid under the hero band so that I can browse vacation stays.

Why P1: the documents call it the page's main area — "Main area — stay list: directly under the hero band, a grid of 12 stay cards".

Acceptance scenarios:

1. Given the Home page has loaded, When the guest looks at the main area, Then 12 stay cards show in a grid of 4 cards per row, 3 rows, directly under the hero band.
2. Given the grid, When the guest reads a card, Then it shows picture, place name, area text, date range, price per night in HKD, a star icon followed by the rating number, and a heart icon.
3. Given the grid, When the guest clicks any card other than the first (Palm Court Pool Villa), Then nothing happens, because those 11 cards are not links.

### Story 2 — Narrow the stays by place (Priority: P1)

As a guest, I want to type a place in the hero's Where field so that the grid shows only the stays that match it.

Why P1: the documents make it the page's real search — "The real search is in the hero" — and describe the filtering in detail.

Acceptance scenarios:

1. Given all 12 cards show, When the guest types into the Where field, Then the grid filters live to cards whose place name or area contains the text, case-insensitive.
2. Given a Where text that matches no card, When the guest has typed it, Then the grid shows the line "No stays match your search."
3. Given a filtered grid, When the guest clears the Where field, Then all 12 cards show again.
4. Given text in the Where field, When the guest clicks the round search button, Then the Where text is applied the same way and the page scrolls down to the stay list.
5. Given the Check in, Check out or Who field, When the guest types into it, Then the field accepts the text and the grid does not filter.

### Story 3 — Open the first stay (Priority: P1)

As a guest, I want to click the Palm Court Pool Villa card so that I go to that stay's page.

Why P1: it is the only link the documents put in the stay list — "Only the first card (Palm Court Pool Villa) is a link".

Acceptance scenarios:

1. Given the grid, When the guest clicks the first card (Palm Court Pool Villa · Ubud, Bali), Then the site goes to /listing, the Listing Detail page (Story 9).

### Story 4 — See and hide today's escape offers (Priority: P1)

As a guest, I want to open today's escape offers when I choose to, so that the page stays short until I ask for them.

Why P1: the documents state the section "is not visible on page load" and give the button both of its labels.

Acceptance scenarios:

1. Given the page has loaded, When the guest looks at the escape offers strip, Then a centered primary Button labeled "Today's escape offers" shows and the offers section is not visible.
2. Given that button, When the guest clicks it, Then the section shows below it — heading "Limited-time escape offers — book now" with 2 Reservation cards side by side, centered — and the label changes to "Hide escape offers".
3. Given the label "Hide escape offers", When the guest clicks it again, Then the section hides and the label returns to "Today's escape offers".

### Story 5 — Explore more destinations from the footer (Priority: P1)

As a guest, I want to switch the footer's category tabs so that I can see the destinations of the category I picked.

Why P1: the documents define the tabs, their order, the selected start state and what each tab shows.

Acceptance scenarios:

1. Given the footer, When the page has loaded, Then a pill Tabs bar shows "Popular" · "Outdoors" · "Indoors" · "Travel experiences" in that order, with "Popular" selected and its four options showing first.
2. Given the tabs bar, When the guest clicks another tab, Then that tab is selected, the others return to normal, and the options list below switches to that tab's four links.
3. Given the options list, When the guest clicks an option link, Then nothing happens — the option links are shown only and are not clickable to other pages.

### Story 6 — Mark a stay with the heart (Priority: P2)

As a guest, I want to tap a stay card's heart so that I can mark it while I browse.

Why P2: the documents keep it temporary — "Not saved after the page reloads" — and it changes nothing else on the page.

Acceptance scenarios:

1. Given a stay card, When the guest clicks its heart icon, Then the heart turns filled or empty.
2. Given a filled heart, When the guest reloads the page, Then the heart is not saved.

### Story 7 — Log in and out with the avatar (Priority: P2)

As a guest, I want the header avatar to show whether I am logged in, so that the header reflects my session on this page.

Why P2: the documents limit it to the page — "State lasts while on the page" — and nothing else on the page changes with it.

Acceptance scenarios:

1. Given the guest is logged out, When the page has loaded, Then the avatar shows the "Log in" affordance.
2. Given the logged-out avatar, When the guest clicks it, Then the guest is logged in and the avatar shows the guest initial "A" with the name "April" beside it.
3. Given the logged-in avatar, When the guest clicks it, Then the guest is logged out and the avatar returns to the "Log in" affordance.

### Story 8 — Request an escape offer (Priority: P2)

As a guest, I want to press "Reserve" on an escape offer so that I can see what happens next, without anything really being booked.

Why P2: it is a demo message on a section that starts hidden, and the documents say nothing is really booked.

Acceptance scenarios:

1. Given the escape offers section shows, When the guest clicks a card's gradient "Reserve" block, Then the note text "You won't be charged yet" is replaced by "Reservation requested — the host will confirm within 24 hours."
2. Given an escape offers card, When the guest reads its date cells or its guests cell, Then they only show their values.

### Story 9 — View one stay in full (Priority: P1)

As a guest, I want to see one stay's photos, information, host and location on one page so that I can decide whether to request it.

Why P1: it is the page's documented purpose — "For: viewing one Bali vacation stay in full — photos, listing info, booking panel, reviews and things to know".

Acceptance scenarios:

1. Given the guest arrives at /listing, When the page loads, Then the tab title is "Palm Court Pool Villa · Airbnb" and the header shows the kit "Main navigation" with the logo image "logo.png" at the far left, then the search pill, and on the right the hamburger icon and the avatar circle.
2. Given the header, When the guest clicks the logo, Then the site goes to "/".
3. Given the page, When the guest looks under the header, Then the photo grid shows one large photo "detail-house-front.png" on the left (about 2/3 width) and, on the right, a 2×2 grid of 4 smaller photos — top-left "detail-living-room.png", top-right "detail-bedroom.png", bottom-left "detail-kitchen.png", bottom-right "detail-bathroom.png" — all with 12px radius and 8px gaps.
4. Given the photo grid, When the guest looks at the bottom-right photo, Then a "Show all photos" button sits in its bottom-right corner.
5. Given the information row below the photo grid, When the guest reads the left text column top to bottom, Then it shows "Palm Court Pool Villa"; "Entire pool villa in Ubud, Bali · Peliatan" with the sub text "8 guests · 4 bedrooms · 5 beds · 3 baths"; a star icon + "4.96 · 112 reviews" with a "See all reviews" link beside it; struck "$2,900 HKD" next to "$2,600 HKD night"; the host avatar "users-icon4.png" with "Hosted by Wayan · Superhost · 6 years of hosting" and a "Message host" link; the description; "Sleeping arrangements" with its 4 options; and "Where you'll be" with "Peliatan, Ubud — 15 minutes to Ubud centre by scooter." and an "Open in Google Maps" link.
6. Given the information row, When the guest scrolls within it, Then the Reservation card in the right column stays visible.

### Story 10 — Request this stay from the booking panel (Priority: P1)

As a guest, I want the booking panel beside the listing so that I can see the whole price and request the stay.

Why P1: the booking panel is one of the four things the documents say this page exists to show, and every one of its values is documented.

Acceptance scenarios:

1. Given the right column, When the guest reads the Reservation card (kit Card type="reservation"), Then it shows struck "$2,900 HKD" next to "$2,600 HKD night", a star icon "4.96" with dot and "112 reviews", CHECK-IN "Dec 18" / CHECKOUT "Dec 20", GUESTS "6 guests", a gradient "Reserve" block, the note "You won't be charged yet", the fee rows "2 nights × $2,600 $5,200 HKD" · "Cleaning fee $480 HKD" · "Service fee $660 HKD" · "Dry-season discount -$560 HKD", and the bold total "Total before taxes $5,780 HKD".
2. Given the card's date cells or its guests cell, When the guest types into one, Then it accepts the text and the fee rows do not change.
3. Given the card, When the guest clicks the "Reserve" block, Then the note "You won't be charged yet" is replaced by "Reservation requested — Wayan will confirm within 24 hours." and nothing is really booked.
4. Given that success text, When the guest reloads the page, Then the text is not saved and is cleared.

### Story 11 — Read the reviews and narrow them by dimension (Priority: P1)

As a guest, I want the rating breakdown and the written reviews, and to narrow them by the dimension that matters to me, so that I can trust the stay.

Why P1: reviews are one of the four things the documents say this page exists to show, and the scale, the 6 dimension buttons and all 5 reviews are documented.

Acceptance scenarios:

1. Given the Reviews section below the information row, When the guest reads its heading, Then it shows a star icon + "4.96 · Overall rating".
2. Given row one of the section, When the guest looks at it, Then the left shows a Review scale with 6 rows — "Cleanliness 4.9" · "Accuracy 5.0" · "Check-in 4.9" · "Communication 4.9" · "Location 4.8" · "Value 4.9" — and to the right of the scale 6 multi-select Buttons, one per dimension: "Cleanliness" · "Accuracy" · "Check-in" · "Communication" · "Location" · "Value".
3. Given no dimension selected, When the guest reads the review rows, Then all 5 documented reviews show, 2 reviews per row, each with avatar, name, date, star icon + number, a dimension tag and its body.
4. Given one or more dimensions selected, When the guest looks at the list, Then the selected buttons are highlighted and only reviews tagged with a selected dimension show.
5. Given the "Accuracy" dimension selected, When none of the 5 reviews carries that tag, Then the review list is empty and shows no message (chosen in chat).
6. Given the rows, When the guest clicks "Show all 112 reviews", Then the message "Showing 5 of 112 reviews in this prototype." shows under the button.

### Story 12 — Open all the photos (Priority: P2)

As a guest, I want to open every photo of the stay so that I can look at them one by one.

Why P2: the grid already shows all 5 photos; the overlay is a second way to see the same set, and closing it returns to the page unchanged.

Acceptance scenarios:

1. Given the photo grid, When the guest clicks "Show all photos", Then a full-screen overlay opens showing all 5 photos in sequence with a close icon, in the grid order: "detail-house-front.png", "detail-living-room.png", "detail-bedroom.png", "detail-kitchen.png", "detail-bathroom.png" (order chosen in chat).
2. Given the overlay, When the guest clicks the close icon, Then it closes and the guest is back on the page.

### Story 13 — Use the header menu, the host links and Things to know (Priority: P2)

As a guest, I want the header menu, the host contact link, the map link and the full house rules so that I can get help and details without losing my place.

Why P2: each of these only shows something or replaces text on the page — the documents say the menu's selections do not change the page and nothing is sent.

Acceptance scenarios:

1. Given the header, When the guest clicks the hamburger icon, Then the kit "Drop Down" component opens, hanging from that icon, with its language · currency · Help Center options; clicking the icon again closes it, and selecting an option does not change the page. The menu's exact item labels come from the Figma design of node 2675-3362 (chosen in chat).
2. Given the header avatar, When the guest clicks it while logged out, Then the guest is logged in and the avatar shows the initial "A" with the name "April"; clicking it again logs the guest out. The state lasts while on the page.
3. Given the header search pill, When the guest looks at it, Then it only shows.
4. Given "See all reviews", When the guest clicks it, Then the page scrolls to the Reviews section.
5. Given "Message host", When the guest clicks it, Then the link text changes to "Message sent — Wayan usually replies within an hour." and stays that way while on the page.
6. Given a sleeping arrangement option, When the guest clicks it, Then that option becomes selected (highlighted), the others return to normal, and the price does not change.
7. Given "Open in Google Maps", When the guest clicks it, Then Google Maps opens for "Palm Court Pool Villa, Ubud, Bali" in a new tab and the page itself stays.
8. Given a "Things to know" item with a "See more" link, When the guest clicks it, Then 2 more lines of text show and the label changes to "See less"; clicking again collapses it.
9. Given the footer, When the guest reads it, Then the first line is the breadcrumb "Airbnb > Ubud, Bali > Peliatan" built from Links (Default), below it the help row "Help Center" · "AirCover" · "Cancellation options" · "Report this listing", and the last line "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms".
10. Given the breadcrumb, When the guest clicks "Airbnb", Then the site goes to "/"; "Ubud, Bali" and "Peliatan" only show, as do the help links and the last-line links.

## Edge cases

- No stay matches the Where text: the grid shows the line "No stays match your search."
- The Where field is cleared: all 12 cards show again.
- Page load: the escape offers section is not visible; only the "Today's escape offers" button shows.
- The heart state is not saved after the page reloads.
- The logged-in state lasts only while the guest is on the page.
- Check in, Check out and Who accept typed text but never filter the grid.
- Clicking one of the 11 unlinked stay cards does nothing.
- Footer tab option links, help row links and the last-line links do nothing when clicked.
- The header has no dropdown menu anywhere, so the hamburger icon opens nothing.
- A stay's picture is named in the documents and the file exists in `my-assets/images`; the documents' own rule for a missing picture is "A missing picture → the item is made without it."
- The first stay card links to /listing, the Listing Detail page (Story 9).
- Page 2: selecting the "Accuracy" dimension matches none of the 5 documented reviews — the review list is then empty and shows no message (chosen in chat).
- Page 2: reloading clears the "Reservation requested — Wayan will confirm within 24 hours." success text and the "Message sent — Wayan usually replies within an hour." link text.
- Page 2: there is no floating price window; while scrolling, the Reservation card alone carries the price (chosen in chat).
- Page 2: Drop Down selections, sleeping arrangement selections and typed dates or guests change nothing else on the page.
- Page 2: "Open in Google Maps" opens a new tab and leaves this page as it is.

## Functional requirements

- FR-001: The site MUST serve the Home page at the address "/" with the tab title "Airbnb — Boutique vacation stays".
- FR-002: The header MUST be the kit component "Main navigation" (Navigation type="main"): the Airbnb logo image "logo.png" at the far left, then the search pill, and on the right the hamburger icon and the avatar circle.
- FR-003: The header MUST have no dropdown menu anywhere; the search pill and the hamburger icon MUST only show ("Nothing, just shows it").
- FR-004: The avatar MUST log the guest in when clicked while logged out, showing the guest initial "A" with the name "April" beside it, and MUST log the guest out when clicked while logged in, returning to the "Log in" affordance, for as long as the guest stays on the page.
- FR-005: The hero band MUST be a full-width photo background "navigation-background.jpg", about 380px tall with a 12px bottom radius, under a soft dark overlay, carrying the white heading "Find your escape" and the sub text "Hand-picked villas and retreats in Bali, Kyoto, Santorini and beyond".
- FR-006: The hero band MUST carry the kit component "Expanded Stays Navigation" (Navigation type="expanded") centered on top of the background photo, with its four labelled fields Where / Check in / Check out / Who plus the round search button.
- FR-007: The Where field MUST be a real text input that filters the stay grid live, case-insensitively, to cards whose place name or area contains the typed text, and MUST show "No stays match your search." when nothing matches.
- FR-008: The round search button MUST apply the Where text the same way and MUST scroll the page down to the stay list.
- FR-009: The Check in, Check out and Who fields MUST be real text inputs the guest can type into, and MUST NOT filter the grid.
- FR-010: The main area MUST show a grid of 12 stay cards (kit Default Card) directly under the hero band, 4 cards per row in 3 rows; each card MUST show picture, place name, area text, date range, price per night in HKD, a star icon followed by the rating number, and a heart icon.
- FR-011: Only the first card (Palm Court Pool Villa) MUST be a link, to /listing; the other 11 cards MUST NOT be links.
- FR-012: The heart icon MUST turn filled or empty when clicked and MUST NOT be saved after the page reloads.
- FR-013: The escape offers strip MUST show a centered primary Button labeled "Today's escape offers" and a section below it that is not visible on page load.
- FR-014: Clicking that button MUST show the section — heading "Limited-time escape offers — book now" with 2 Reservation cards side by side, centered — and MUST change the label to "Hide escape offers"; clicking again MUST hide the section and restore the label.
- FR-015: Each escape offers card MUST show the struck original price and the new price per night in HKD, a star icon followed by the rating with dot and review-count link, CHECK-IN / CHECKOUT date cells and a full-width GUESTS cell, a gradient "Reserve" block, the note text "You won't be charged yet", the fee rows (nights, cleaning fee, service fee, discount row in green) and a bold total row, with its title line above the fees.
- FR-016: Clicking a "Reserve" block MUST replace "You won't be charged yet" with "Reservation requested — the host will confirm within 24 hours." and MUST NOT really book anything.
- FR-017: The escape offers cards' date cells and guests cell MUST only show their values.
- FR-018: The guest favourite strip MUST show the heading "Guest favourites this season" with 2 highlight callouts — first the bold lead "Poolside escapes" then "Villas with a private pool rated 4.9 or higher.", second the bold lead "Jungle retreats" then "Quiet hideaways under an hour from the airport." — and MUST do nothing else.
- FR-019: The footer MUST show the heading "Explore more destinations" with a pill Tabs bar holding "Popular" · "Outdoors" · "Indoors" · "Travel experiences" in that order, "Popular" selected first, and below the tabs a detailed options list built from the kit Links component set (Default variant).
- FR-020: Clicking a footer tab MUST select it, return the other tabs to normal, and switch the options list to that tab's four links; the option links MUST only show.
- FR-021: The footer MUST show the help row "Help Center" · "AirCover" · "Accessibility" · "Cancelation options" as Default Links, below the options list, and those links MUST only show.
- FR-022: The last line of the page MUST be "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms" shown as Default Links; clicking does nothing.
- FR-023: Every rating MUST be shown as a star icon immediately followed by the number, and every price MUST be shown as "$ number HKD" with the per-night unit after it.
- FR-024: The page MUST use only the kit's components: Navigation (main · "Main navigation"), Navigation (expanded · "Expanded Stays Navigation"), Tabs (pill), Card (default), Card (reservation), Callout (property highlight), Links, Button.
- FR-025: The layout MUST follow 80px left and right page margin, 64px between sections, 24px between cards, 1120px widest content and 4 cards in one row; every rule the documents leave empty MUST come from that page's Figma design, not from a made-up value.
- FR-026: Every visible message MUST read like a real product, with no developer-style wording anywhere.
- FR-027: The site MUST serve the Listing Detail page at the address "/listing" with the tab title "Palm Court Pool Villa · Airbnb".
- FR-028: Its header MUST be the kit component "Main navigation" (Navigation type="main") — the logo image "logo.png" at the far left, then the search pill, and on the right the hamburger icon and the avatar circle — and, unlike Home, MUST include the kit "Drop Down" component hanging from the hamburger icon.
- FR-029: The header logo MUST go to "/"; the search pill MUST only show; the avatar MUST log the guest in on click when logged out (initial "A" with the name "April") and log the guest out on click when logged in, for as long as the guest stays on the page.
- FR-030: The hamburger icon MUST open the Drop Down menu and clicking it again MUST close it; its options (language · currency · Help Center) MUST NOT change the page, and their exact labels MUST come from the Figma design of node 2675-3362.
- FR-031: The photo grid MUST show one large photo on the left, "detail-house-front.png", about 2/3 width, and on the right a 2×2 grid of 4 smaller photos — top-left "detail-living-room.png", top-right "detail-bedroom.png", bottom-left "detail-kitchen.png", bottom-right "detail-bathroom.png" — with 12px radius and 8px gaps on all photos.
- FR-032: The bottom-right photo MUST carry a "Show all photos" button in its bottom-right corner; clicking it MUST open a full-screen overlay showing all 5 photos in sequence with a close icon, in the grid order, and closing MUST return to the page.
- FR-033: The information row MUST show a left text column with, top to bottom: "Palm Court Pool Villa"; "Entire pool villa in Ubud, Bali · Peliatan" and the sub text "8 guests · 4 bedrooms · 5 beds · 3 baths"; a star icon + "4.96 · 112 reviews" with a "See all reviews" link beside it; struck "$2,900 HKD" next to "$2,600 HKD night"; the host avatar "users-icon4.png" with "Hosted by Wayan · Superhost · 6 years of hosting" and a "Message host" link; the documented description; the "Sleeping arrangements" heading with 4 selectable room-type options listed vertically; and the "Where you'll be" heading with "Peliatan, Ubud — 15 minutes to Ubud centre by scooter." and an "Open in Google Maps" link.
- FR-034: "See all reviews" MUST scroll to the Reviews section.
- FR-035: "Message host" MUST change its link text to "Message sent — Wayan usually replies within an hour." and keep it while on the page.
- FR-036: A sleeping arrangement option MUST become selected (highlighted) when clicked while the others return to normal; the selection MUST NOT change the price.
- FR-037: "Open in Google Maps" MUST open Google Maps for "Palm Court Pool Villa, Ubud, Bali" in a new tab, and the page itself MUST stay.
- FR-038: The right column beside the text column MUST hold a Reservation card (kit Card type="reservation") with the documented values, and it MUST stay visible while scrolling within the information row.
- FR-039: The Reservation card's date cells and guests cell MUST be real text inputs the guest can type into, and MUST NOT change the fee rows.
- FR-040: Clicking the "Reserve" block MUST replace the note "You won't be charged yet" with "Reservation requested — Wayan will confirm within 24 hours."; that success text MUST NOT be saved and reloading the page MUST clear it.
- FR-041: The Reviews section MUST show the heading star icon + "4.96 · Overall rating", a Review scale with the 6 documented rows, 6 multi-select dimension Buttons to the right of the scale, the 5 documented review rows at 2 per row (avatar, name, date, star icon + number, dimension tag, body), and a "Show all 112 reviews" button below them.
- FR-042: The dimension Buttons MUST be multi-select, several on at once, with selected buttons highlighted and the list showing only reviews tagged with a selected dimension; when none is selected all reviews MUST show, and when a selected dimension matches no review the list MUST be empty with no message.
- FR-043: "Show all 112 reviews" MUST show the message "Showing 5 of 112 reviews in this prototype." under the button.
- FR-044: The Things to know section MUST show its heading and the 4 documented items in order; each "See more" link MUST expand to show its 2 documented lines and change its label to "See less", and clicking again MUST collapse it.
- FR-045: The footer MUST show, first, the breadcrumb "Airbnb > Ubud, Bali > Peliatan" built from Links (Default), below it the help row "Help Center" · "AirCover" · "Cancellation options" · "Report this listing" as Links (Default), and as the last line "© 2026 Airbnb, Inc." followed by "Privacy" · "Settings" · "Terms".
- FR-046: The breadcrumb item "Airbnb" MUST go to "/"; "Ubud, Bali" and "Peliatan" MUST only show, as MUST the help row links and the last-line links.
- FR-047: Page 2 MUST have no floating price window; the Reservation card alone carries the price while scrolling, staying visible within the information row (chosen in chat — this replaces the floating window the first Page 2 answers described).
- FR-048: Both pages MUST follow the shared design principles: every spacing and size value a multiple of 8 (8/16/24/32/48/64/80); internal padding smaller than the gaps between groups, with blank space rather than lines or boxes separating sections; repeated elements identical in size, structure and corner radius, with at most one element intentionally breaking the rhythm; typography only in the 3 token tiers (title 22px, body 16px, body-sm 14px), body text left-aligned and centered text only for short titles; line lengths within the 704px / 1120px content columns (about 45–75 characters); color 60-30-10 — neutrals for the canvas, dark text and borders for structure, brand #FF385C only for actions and active states, headings never colored, and red only for urgent or destructive signals.
- FR-049: Page 2 MUST follow 80px left and right page margin, 64px between sections, 24px between cards, 1120px widest content, an information text column about 704px wide with the 373px Reservation card on the right and 80px between them, and review rows 2 side by side; every rule the documents leave empty MUST come from that page's Figma design, not from a made-up value.
- FR-050: Page 2 MUST use only the kit components its rules list — Main navigation (with Drop Down), Card (reservation), Review (scale + row), Buttons, Links — with Callout dropped (chosen in chat). The kit's starter Icon and Text parts carry the star icons, headings and static text, as `plan.md` records.
- FR-051: The Listing Detail values MUST match the Home page: the same name, rating 4.96, 112 reviews, "$2,600 HKD night" struck "$2,900 HKD", Dec 18 / Dec 20, 6 guests, fees $5,200 / $480 / $660 / -$560 and total "$5,780 HKD" — the Reservation card and Home's escape offer Card A are the same card with the same numbers.

## Key entities

- Stay (12, in a fixed left-to-right, top-to-bottom order): place name, area text, date range, price per night in HKD, rating, picture file, linked or not. Only the first stay is linked.
- Escape offer card (2: Card A left, Card B right): title line, struck original price, new price per night in HKD, rating, review count, check-in date, checkout date, guests, nights fee row, cleaning fee, service fee, discount row (green), total before taxes.
- Footer tab category (4): tab name and its four option links.
- Guest: logged out ("Log in" affordance) or logged in (initial "A", name "April").
- Listing (Page 2, one stay): name, location line, guest / bedroom / bed / bath counts, rating, review count, struck and current price per night in HKD, host name, host avatar, host status and years of hosting, description text.
- Photo (Page 2): file name and position — 1 large plus 4 in a 2×2 grid, and the same 5 in the overlay's sequence.
- Sleeping arrangement option (4): room label and bed text, plus whether it is selected.
- Rating dimension (6): name and score; the same 6 names are the filter buttons and the review tags.
- Review (5): avatar, name, date, star rating, dimension tag, body text.
- Reservation (Page 2): check-in, checkout, guests, nights fee row, cleaning fee, service fee, discount, total before taxes, and the note or success text.
- Things-to-know item (4): heading, text, and for two of them a "See more" with its 2 extra lines.

## Success criteria

Chosen in chat: the documented behaviors are the checks.

- SC-001: Home at "/" shows all 12 documented stays with their exact place, dates, HKD price and rating.
- SC-002: Typing in Where narrows the grid, and text that matches nothing shows "No stays match your search."
- SC-003: "Today's escape offers" opens the 2 documented offer cards and its label becomes "Hide escape offers".
- SC-004: Each footer tab shows exactly its four documented links.
- SC-005: /listing shows the same numbers as Home's first card and escape offer Card A — "Palm Court Pool Villa", ★ 4.96, 112 reviews, $2,600 HKD night struck $2,900 HKD, Dec 18–20, 6 guests, total $5,780 HKD.
- SC-006: On /listing the 5 documented photos, the 6 rating dimensions, the 5 reviews, the 4 sleeping arrangement options and the 4 things-to-know items all show, and "Show all 112 reviews" prints "Showing 5 of 112 reviews in this prototype."

## Clarifications

### Session 2026-12-13

- Q: Where should the answers to the page questions be recorded, given that the kit blocks AI writes to `my-docs/inbox/`? → A: "Into my-docs/specs/" — the AI runs the kit's document flow and records every answer in the four spec files; `my-docs/inbox/Page1-Home.md` stays the student's untouched original (chosen in chat)
- Q: Importing the new Figma node invalidated the approved text style plan and froze token regeneration — fix it now? → A: "Re-approve the text plan now", then "Approve revision 8" — `docs/plans/typography.md` revision 8 applied with all 8 values byte-identical to revision 7; tokens rebuild again (chosen in chat)
- Q: What is the project's name? → A: "Airbnb — Boutique vacation stays" — the exact tab title given for Home (chosen in chat)
- Q: What is the whole site in one sentence? → A: Home's own line, "Browsing vacation stays through the expanded search in the hero band and a grid of listing cards" (chosen in chat)
- Q: Which three mood words describe the look and feel? → A: "hand-picked · quiet · escape", taken only from the documented copy (chosen in chat)
- Q: The first stay card goes to /listing, but no /listing page is documented. Keep the link and build /listing later, make that card not a link, or wait for your /listing answers? → A: "Keep the link, build /listing later" — Home's first card stays a link to /listing and the specs record /listing as a later page (chosen in chat)
- Q: Besides Home and /listing, are there any other pages? → A: "Only Home and /listing" — the site is 2 pages, and /listing waits for its own answers (chosen in chat)
- Q: How will you know the website works? → A: "Use the documented behaviors" — SC-001 to SC-004 above (chosen in chat)
- Q: Where does the hero's "soft dark overlay" come from, given that no token can carry it? → A: "Read it from the Figma design" — the overlay comes from the Home frame's own Figma CSS when the page is built; no token is invented (chosen in chat)
- Q: Your correction made the hero background "navigation-background.jpg", but the approved specs said "detail-yard.png". Bring the specs in line? → A: "Update the specs too" — the hero band background is now navigation-background.jpg in FR-005 above and in `plan.md` (the hero band section row and its photo line); `constitution.md` names no file, so it is unchanged. detail-yard.png stays unused (chosen in chat)
- Q: Your Page 2 answers say "Address: /", but Home already uses "/" and Home's first card links to /listing. Which address goes in the document? → A: "/listing" (chosen in chat)
- Q: "Show all photos" opens an overlay with "all 6 photos", but the grid names 5 photo files. What should the document say? → A: "Show the 5 grid photos" — detail-house-front.png, detail-living-room.png, detail-bedroom.png, detail-kitchen.png, detail-bathroom.png (chosen in chat)
- Q: Your Page 2 rules say the page uses the kit's Callout, but no section says where it appears. Where is the Callout used? → A: "Callout is not used on this page" — Page 2's component list is Main navigation (with Drop Down), Card (reservation), Review (scale + row), Buttons, Links (chosen in chat)
- Q: Which kit part are the 4 sleeping arrangement options? → A: "Buttons" (chosen in chat)
- Q: What builds the footer breadcrumb "Airbnb > Ubud, Bali > Peliatan"? → A: "Built from Links (Default)" — the three items are Links and the ">" separators are plain text, so the page stays inside its own component list (chosen in chat)
- Q: Selecting the "Accuracy" dimension matches none of the 5 documented reviews. What should the review list show then? → A: "Nothing — the review list is empty", with no message (chosen in chat)
- Q: "Booking conditions" and "House rules" each have a "See more" link that expands to 2 more lines, but the answers don't give those lines. What are they? → A: Booking conditions → "A refundable security deposit of $800 HKD is required, returned within 7 days after checkout." and "Main guests must be 18 or older; children are welcome." House rules → "Quiet hours are 10:00 pm to 8:00 am." and "Extra guests are not allowed without asking the host first." (given in chat)
- Q: The header Drop Down holds "language · currency · Help Center options", which read as descriptions rather than exact labels. What should the menu items say? → A: "Read the labels from the Figma design" — they come from node 2520-1264's own design read when the page is built (chosen in chat)
- Q: "Show all photos" opens the 5 photos "in sequence". Which order? → A: "The grid order" — detail-house-front.png, detail-living-room.png, detail-bedroom.png, detail-kitchen.png, detail-bathroom.png (chosen in chat)
- Q: Importing the Listing Detail node froze the token rebuild again, the same text-plan hash defect. Approve typography revision 9? → A: "Approve revision 9" — all 8 values byte-identical to revision 8, only the three hashes refreshed (chosen in chat)
- Q: You chose "Not now" for Page 2 earlier, but you have now sent its answers. Fold Page 2 into my-docs/specs/? → A: "Yes, update the specs now" (chosen in chat)
- Q: Should the specs drop the floating price window and add your shared design principles, to match the two documents you are pasting? → A: "Yes, sync the specs now" — the floating-window story is deleted and the old Story 14 becomes Story 13; FR-047 now says Page 2 has no floating price window and the Reservation card alone carries the price while scrolling; FR-048 now carries the shared design principles; the floating window is gone from the edge cases, the key entities, `plan.md`'s sections table and its action list; and the shared principles are also recorded as `constitution.md` principles 10 to 13 (chosen in chat)
- Q: Your pasted Page1-Home.md gives node 2674-2529 for Home, while the specs recorded node 2520-1263. Which is the real Home frame? → A: "Confirmed: the real Home frame is node 2674-2529 … Use it only for the color import and the specs Figma-link update. Do NOT re-implement or change any page code, plan or approved content from this frame — both pages are already built and check-clean." The import ran (Added: none, Changed: none, palette still 20 colors) and the Home links in `constitution.md` and `plan.md` now point at 2674-2529; no page content was re-derived from it (given in chat)
- Q: Your saved Page2-Listing Detail.md gives node 2675-3362 for Listing Detail, while the specs recorded node 2520-1264. Which is the real frame? → A: "Page2-Listing Detail.md is now saved with my full answers; item 2 holds my Listing Detail frame link (node 2675-3362). Update my specs — read the changed inbox file, import that node's colors, and keep the page code untouched." The import ran (Added: none, Changed: none, palette still 20 colors) and every Listing Detail node reference in these specs now reads 2675-3362; the earlier Drop Down answer above keeps its original node as the historical record. No page code was touched and no design fact was re-derived from the frame (given in chat)
- Note on the changed document: `my-docs/inbox/Page2-Listing Detail.md` was read line by line and agrees with these specs on everything except that node number — address /listing, tab title, the 6 sections, the 5 photos and their overlay order, the Reservation card values, the 5 reviews, the two "See more" texts, no floating price window, the component list without Callout, the breadcrumb from Links, and the shared design principles. No spec line needed changing for any of it.
- Note: every page fact in these specs comes from the student's chat messages of 2026-12-13 — the five answers for Page 1: Home, the five answers for Page 2: Listing Detail (pages, Figma links, sections and their content, actions, design rules), the shared design principles, and the choices recorded above. No fact was taken from the blank inbox forms or invented.
