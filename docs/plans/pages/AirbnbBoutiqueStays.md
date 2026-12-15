---
kind: page
site: AirbnbBoutiqueStays
revision: 17
status: approved
source_kind: spec
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; my-website/figma/Home.png (saved from frame 2520:1263, blank; specs confirm 2674-2529, student kept the blank picture on 2026-12-13); my-website/figma/ListingDetail.png (saved from frame 2520:1264, blank; specs confirm 2675-3362, student kept the blank picture on 2026-12-13)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Two pages, Home (/) and ListingDetail (/listing), assembled only from catalog parts and the student's documented copy. Every behavior the kit's reviewed part APIs cannot carry was settled in chat (Q-01…Q-14) and is listed below as left out or re-parted; nothing is invented.

Read `my-docs/specs/plan.md` (Website part) and `my-docs/specs/spec.md`. The saved Figma screen pictures (`my-website/figma/Home.png`, `my-website/figma/ListingDetail.png`) rendered blank, so all sizes and copy come from the documents and the chat answers, not from the pictures. The specs later confirmed frames 2674-2529 (Home) and 2675-3362 (Listing Detail); on 2026-12-13 the student chose to keep the saved blank pictures, so no Figma size enters this plan (Q-16).

Revision 5 fixes five rendered-layout bugs the student reported on 2026-12-13 against those frames: overlapping stay cards, drifting review filters, a Reservation card that can cover content, the Expanded Stays Navigation not sitting over the hero photo, and photos spilling out of their frames. All fixes are layout-only CSS (Q-17, Q-18): the hero photo becomes an absolutely positioned bottom layer inside a fixed-height clipped band with the search bar in the same grid cell above it (the only overlapping pair on the site); the stay grid keeps the Card part's own 303px width in four fixed 303px columns centred in a 1284px band; photo containers get fixed sizes with overflow hidden and width-filling images; the review filters stack in one column beside the scale; the Reservation card is static in its 373px column. No component API, copy, interaction or approved behavior changes.

Revision 7 wires the interactions that Navigation revisions 3, Card revisions 5 to 7 and Card revision 9 added to the parts, which is what Q-01, Q-02 and Q-03 had left out because the parts could not carry them at the time. Home's hero Expanded bar takes typed text through `onSearchChange` with the four cells' text held in page state; both headers take `onAvatarClick` for a signed-in guest called ABC whose avatar is users-icon7; eleven of Home's twelve stay cards take `heartSaved` and `onHeartToggle`, and the first card links to /listing through Card's own new `href` instead of a clickable Tile wrapper, so all four cards in a row are the same element with the same box and only card 1 navigates. /listing's reservation card takes `onReserveClick`, and its note line — the only thing that changes — swaps to the student's confirmation copy, held in page state so a reload clears it. /listing's header also gains the kit Drop Down with Help, More and Information Centre, shown only after the hamburger is clicked; Home's header has none. Two /listing sentences lose the word "prototype". No part CSS is overridden, no section becomes conditional, and every length stays a Layout token.

Revision 8 removes the eleven `heartSaved` bindings the paragraph above describes, and changes nothing else. Card revision 10 removed that prop from the part and gave the heart its own internal flag, because `scripts/lib/page-flow.mjs` treats every finite-valued prop of a student-reviewed part as review scope a page may not bind, and `scripts/lib/catalog.mjs` gives every boolean prop finite options — so revision 7's bindings could never pass `pnpm ai:check-page`. Home's cards 2 to 12 now bind only `onHeartToggle`, which reports each click while the part flips its own heart, so the documented behavior is unchanged and a reload still starts unsaved. Card's `codeHash` moves to revision 10's value while its `cssHash` stays the same, because revision 10 touched no CSS. Every other line of revision 7 is byte-identical, including the eleven `onHeartToggle` purposes, which still read accurately: a click does save or unsave that stay.

Revision 9 fixes two rendered defects the student confirmed on 2026-12-15, both measured in Chromium at 1440x1024 against the running site before anything was changed. First, Home's row of four stay cards spanned x 78 to 1362 — a 1284 row against the header's and the hero band's 1120 — because four fixed 303 columns with 24 gutters cannot fit a 1120 band, and the 1280 in the report was the root's border-box, which already contains its own 80 of `padding-inline`. The student chose to shrink the cards rather than widen the band, so all twelve Home cards now pass Card revision 11's additive `width: 262` and the stay-list columns become `repeat(4, minmax(0, 1fr))`, exactly 262 each inside the unchanged 1120 band. The header, the hero band and every other section keep their measured 1120, and no root length changes. Second, /listing's review dimension tags were being stretched by their own grid: with the default `align-items` and `justify-items` a tag filled its 548 column, and in `review-pair-3`, which holds only a tag and a review, row-major placement put them side by side so the tag measured 548 by 113 beside the review instead of sitting above it. All three pair sections now set `justify-items: start` and `align-items: start`, so every tag is a compact 20-high bar at the start of its cell, and `review-pair-3` becomes a single column so its tag sits above Tom's review as the other two pairs already do. The reviews are untouched by that: `.ds-review--review` carries its own fixed `width: calc(var(--spacing) * 133.75)`, measured at 535, and a definite width ignores the alignment change. `grid-auto-flow` is deliberately left alone, because the dimension filters hide reviews and a column-major flow would reflow tags against the wrong reviews. No part CSS is overridden, no `.ds-*` size is restyled, and every length stays a Layout token.

Revision 10 refreshes one catalog hash and nothing else. Card revision 12 appended a single scoped declaration — `.ds-card--default .ds-card__star { color: var(--color-primary); }`, a deliberate deviation from Figma's #222222 that Card's own §6 and §20 record as an instructed deviation rather than a match — so Card's `cssHash` moves to 31ca0360 while its `codeHash` stays at 526e44d7, because that revision changed no TypeScript. No section, item, prop, binding, layout declaration or sentence of copy changes here, so both page files keep exactly the markup and CSS revision 9 generated and only their digest line moves. The visible effect on these pages is that the star in each of Home's twelve stay cards renders #FF385C instead of #222222; the two escape-offer cards on Home and the reservation card on /listing keep the source's #222222 star, because the rule is scoped to `type="default"`.

Revision 11 refreshes one catalog hash again, and the reason is a mistake rather than a design change. `pnpm ds:guard` reported one error, G10, at `src/components/Card/Card.css:463`: the comment revision 12 had appended to Card's CSS quoted the source's star colour as a literal, and G10 scans component CSS for hard-coded colours without skipping comments. The comment was reworded — no selector, declaration or value changed, and Card renders identically, which `pnpm ai:check Card` and `pnpm ai:verify Card` (10 stories, 10 play functions) confirmed again, with `pnpm ds:guard` returning to 0 errors and its 17 pre-existing warnings. The file's bytes moved, so Card's `cssHash` moved from 31ca0360 to f2bdaa9a while `codeHash` stays at 526e44d7. That also invalidates the Card review recorded minutes earlier, so one more `pnpm ds:review Card` is needed before the page checks can pass, though nothing about what that review covers has changed. No section, item, prop, binding, layout declaration or sentence of copy changes here, so both page files keep exactly the markup and CSS revision 9 generated and only their digest line moves.

Revision 12 fixes two /listing defects the student reported on 2026-12-15, both measured in Chromium at 1440x1024 against the running site before anything was changed. First, the review dimension tags were still not paired with their own reviews. Each pair section placed its children in DOM order tag-mei, tag-daniel, review-mei, review-daniel into a two-column row-major grid whose one 24px gap served both axes, so every tag floated a full gutter above the review block — measured 24px from each tag's bottom to its review's top for all five pairs, with the left edges already aligned (delta 0) and every tag 20 high — and because a tag and its review sat in different grid rows, a dimension filter hiding one pair reflowed the surviving pair side by side: with Cleanliness selected, tag-mei measured x 160 while review-mei moved to x 732 in the same row (delta 572), and Check-in behaved the same. The two four-item sections now order their children as alternating pairs (tag-mei, review-mei, tag-daniel, review-daniel; tag-sofia, review-sofia, tag-aiko, review-aiko) and become two-row column-flow grids — `grid-template-columns: repeat(2, minmax(0, 1fr))`, `grid-template-rows: repeat(2, minmax(0, auto))`, `grid-auto-flow: column` — keeping the 24px column gap (`calc(var(--spacing) * 6)`) with a small `calc(var(--spacing) * 1)` row gap, so each tag sits directly above its own review; review-pair-3 keeps its single column with the same row-gap treatment. Because the tag and the review of a pair share one hidden condition and each pair is now DOM-adjacent, hiding a pair leaves the surviving pair's tag directly above its own review in the first column, with no side-by-side reflow. This supersedes revision 9's decision to leave `grid-auto-flow` alone (Q-32): column-major flow is only dangerous with the old tag-tag-review-review DOM order; with the alternating pair order it is what keeps a pair together when the other pair hides. Revision 9's `justify-items: start` and `align-items: start` stay, so tags remain compact 20-high bars. Second, /listing had no way back to Home. One new section, back-home, sits between the header and the photo grid and holds the kit Link part with `href: "/"` and the label "← Back to stays": Link already renders a real anchor and P05 forbids navigation code in a page file, so a Button with a location handler is not compliant and the Card part is not touched. The Link catalog check of 2026-12-15 permits this new page use (Q-37). Page CSS keeps the link left-aligned on its own thin row; because the root grid's row-gap is a uniform 64px and CSS grid has no per-row gap, the small vertical gaps above and below the row — 8px each, the documented scale's smallest step — come from `margin-block: 0 calc(var(--spacing) * -14)` on the header section and `margin-block: calc(var(--spacing) * -14) 0` on the photo-grid section, allowlisted properties and token multiples only, deterministic for any header height (Q-38). Every section from photo-grid down moves one grid row and info-right's span becomes 5 / 8. No part changes, no part CSS is overridden, no copy changes beyond the student's new label, and every length stays a Layout token. Home keeps exactly the markup and CSS revision 9 generated, so only its digest line moves.

```page-spec
{
  "title": "Airbnb — Boutique vacation stays",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "c57911bb90e2f2bed47303f7e429fa36b689311e3650346bed5269cff0d183a3",
      "cssHash": "ed585285ecc6b8f0ed7f2d4c18e3130122342a296918535b6187892d6633564b",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Card": {
      "codeHash": "526e44d730696f6d94f65bdbda60f4231e34fc328ad48437a7f31f84f6354725",
      "cssHash": "f2bdaa9a89b5b1cbd2278a0a9fc94e70ed4eff80881e4ce94164dcd76a40d67e",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Dropdown": {
      "codeHash": "a1fe73fe17ac429245a5e9c42cae86c24415f5d532e42ca9827ba39772dcbaad",
      "cssHash": "02a67f3d2fa085685d21510a8cd90adb7403fc83d33d42cd1a8605b4fdaba629",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Callout": {
      "codeHash": "7112c83b9f6f909d15d9e15b6bd72af4585bbcba641ffa5519fb185b1a7324de",
      "cssHash": "630082fb3d2ea15afa8ecdc2d070ecd0694d86bd21b7668c336d995ff55ab258",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Tabs": {
      "codeHash": "12b3c9f112273a17aa85c73ae36290cbec008193c4d8fbc2880fcd29a3b4745c",
      "cssHash": "3de3b06944eace51365e395caf00e2ddbfc956a706603747bb9f464c84472f2a",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Link": {
      "codeHash": "760188aa7a1d190b9edf279f03a69ce7c6966fd5b34e02ae6baea76463f0c327",
      "cssHash": "bc9051bd03946c8e79bbd81ec07e9d1eef582b2b25c2c4f4eb28c9745ce9e0e9",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Button": {
      "codeHash": "fcddf65197e8c4ca9461942691ae4b4c2c9e99d176f8b34d5000a0153210d5c0",
      "cssHash": "4229e968ad238c05bcb713b7986f509e494cdf988019cafc7cdfaea530cb15bb",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Icon": {
      "codeHash": "b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525",
      "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Review": {
      "codeHash": "07ecfd0365862fd5f9990b441dadff2ed30268ad3ff6f582861e14b5a5ae3361",
      "cssHash": "1491009a5924297c66ec12b4ea82a57c427f3910f66ae2a6fd1cf41cd8e1e6d5",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Tile": {
      "codeHash": "e24b336b4990f4656b9fedfa1383c65fbcc844a9fb4b6c9576c814876150ec51",
      "cssHash": "8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Modal": {
      "codeHash": "ed4690ac9e1773c3a8855177a1deae76d152dfa26afe2aa90bd26d881496d72d",
      "cssHash": "163f3645a1594ce790877aaa6ab7e58de946f499112b72148f06499f8799b15a",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f7a53a61522325bc807cb4248879b5fa4c25683dcfe04f1992733330852cdb0c"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Airbnb — Boutique vacation stays",
      "evidence": "my-docs/specs/plan.md Home sections and stay/escape/footer data; my-docs/specs/spec.md Stories 1-8 and FR-001..FR-026; chat answers 2026-12-13 (Q-01..Q-14); Figma frame 2520:1263 saved as my-website/figma/Home.png (the saved picture rendered blank, so sizes come from the documents).",
      "responsive": "Desktop only, chosen in chat (Q-11): one 1440x1024 Figma frame, 4 stay cards per row; no media entries because the documents define no smaller breakpoint. From revision 15 the root is fluid (max-width none) inside the 80px page margins: the header and the hero band bleed to the true viewport edge, the stay-card row keeps its own 1120px band centred so the twelve 262px cards and their 24px gutters are unchanged at any width (Q-39), and the remaining sections fill whatever width sits between the 80px margins (Q-41). From revision 16 the header and the hero band share grid row 1: the photo band is the bottom paint layer of that cell and the header floats above it, while `align-self: center` keeps the hero search bar's own box clear of the header row (Q-42, Q-43). From revision 17 the Home header also passes Navigation's reviewed `showSearch: false` and `surface: translucent` (Q-44): the middle search pill of the Main bar is hidden and the bar carries a translucent pure-white surface of its own again, still floating on the photo band.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "main-nav",
              "component": "Navigation",
              "props": { "type": "main", "overlay": true, "showSearch": false, "surface": "translucent", "logoAlt": "Airbnb", "anywhereLabel": "Anywhere", "anyWeekLabel": "Any week", "addGuestsLabel": "Add guests" },
              "bindings": {
                "logoSrc": { "name": "logoImage", "purpose": "The header logo picture logo.png from my-assets/images" },
                "hostLabel": { "name": "hostLabel", "purpose": "Log in while signed out, ABC once the avatar has been clicked" },
                "avatarSrc": { "name": "avatarImage", "purpose": "Nothing while signed out, so the reconstructed silhouette shows; users-icon7.png from my-assets/images once signed in" },
                "onAvatarClick": { "name": "toggleSignedIn", "purpose": "Signs the guest in as ABC or out again; it navigates nowhere" }
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "hero-photo",
          "items": [
            { "id": "hero-background", "image": "navigation-background", "alt": "" }
          ]
        },
        {
          "id": "hero-copy",
          "items": [
            { "id": "hero-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "children": ["Find your escape"], "states": ["default"] },
            { "id": "hero-sub", "component": "Text", "props": { "as": "p", "variant": "body", "tone": "secondary" }, "children": ["Hand-picked villas and retreats in Bali, Kyoto, Santorini and beyond"], "states": ["default"] }
          ]
        },
        {
          "id": "hero-search",
          "items": [
            {
              "id": "expanded-nav",
              "component": "Navigation",
              "props": { "type": "expanded" },
              "bindings": {
                "fields": { "name": "searchFields", "purpose": "The four cells and the text they currently show — Where, Check in, Check out, Who — held in page state and starting at the documented words" },
                "onSearchChange": { "name": "handleSearchChange", "purpose": "Stores what the guest types in the cell that reported it, so the bar keeps the text and a reload starts again from the documented words" }
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stay-list",
          "items": [
            {
              "id": "stay-card-1",
              "component": "Card",
              "props": { "type": "default", "href": "/listing", "width": 262, "title": "Palm Court Pool Villa", "metaLines": ["Ubud, Bali", "Dec 18–20"], "price": "$2,600 HKD", "priceUnit": "night", "rating": "4.96", "imageAlt": "Palm Court Pool Villa, Ubud, Bali" },
              "bindings": { "imageSrc": { "name": "stayImage1", "purpose": "Picture of stay 1, detail-house-front.png" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-2",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Maple Garden Machiya", "metaLines": ["Arashiyama, Kyoto", "Dec 5–7"], "price": "$1,500 HKD", "priceUnit": "night", "rating": "4.88", "imageAlt": "Maple Garden Machiya, Arashiyama, Kyoto" },
              "bindings": { "imageSrc": { "name": "stayImage2", "purpose": "Picture of stay 2, house-front.jpg" }, "onHeartToggle": { "name": "toggleHeart2", "purpose": "Saves stay 2 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-3",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Cliffside White Villa", "metaLines": ["Oia, Santorini", "Nov 21–23"], "price": "$2,100 HKD", "priceUnit": "night", "rating": "4.91", "imageAlt": "Cliffside White Villa, Oia, Santorini" },
              "bindings": { "imageSrc": { "name": "stayImage3", "purpose": "Picture of stay 3, interior-lounge.jpg" }, "onHeartToggle": { "name": "toggleHeart3", "purpose": "Saves stay 3 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-4",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Rainforest Canopy Cabin", "metaLines": ["Chiang Mai", "Dec 12–14"], "price": "$1,200 HKD", "priceUnit": "night", "rating": "4.79", "imageAlt": "Rainforest Canopy Cabin, Chiang Mai" },
              "bindings": { "imageSrc": { "name": "stayImage4", "purpose": "Picture of stay 4, modern-house.jpg" }, "onHeartToggle": { "name": "toggleHeart4", "purpose": "Saves stay 4 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-5",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Oceanfront Stilt House", "metaLines": ["Phuket", "Nov 18–20"], "price": "$3,300 HKD", "priceUnit": "night", "rating": "4.94", "imageAlt": "Oceanfront Stilt House, Phuket" },
              "bindings": { "imageSrc": { "name": "stayImage5", "purpose": "Picture of stay 5, living-falt.jpg" }, "onHeartToggle": { "name": "toggleHeart5", "purpose": "Saves stay 5 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-6",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Sunlit Garden Suite", "metaLines": ["Canggu, Bali", "Dec 1–3"], "price": "$1,700 HKD", "priceUnit": "night", "rating": "4.82", "imageAlt": "Sunlit Garden Suite, Canggu, Bali" },
              "bindings": { "imageSrc": { "name": "stayImage6", "purpose": "Picture of stay 6, interior-room.jpg" }, "onHeartToggle": { "name": "toggleHeart6", "purpose": "Saves stay 6 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-7",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Marble Lagoon Villa", "metaLines": ["Maldives", "Dec 8–10"], "price": "$4,500 HKD", "priceUnit": "night", "rating": "4.99", "imageAlt": "Marble Lagoon Villa, Maldives" },
              "bindings": { "imageSrc": { "name": "stayImage7", "purpose": "Picture of stay 7, interior-falt.jpg" }, "onHeartToggle": { "name": "toggleHeart7", "purpose": "Saves stay 7 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-8",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Quiet Bamboo Studio", "metaLines": ["Sidemen, Bali", "Nov 25–27"], "price": "$980 HKD", "priceUnit": "night", "rating": "4.87", "imageAlt": "Quiet Bamboo Studio, Sidemen, Bali" },
              "bindings": { "imageSrc": { "name": "stayImage8", "purpose": "Picture of stay 8, bedroom.jpg" }, "onHeartToggle": { "name": "toggleHeart8", "purpose": "Saves stay 8 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-9",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Coral Bay Bungalow", "metaLines": ["Nusa Penida, Bali", "Dec 15–17"], "price": "$1,350 HKD", "priceUnit": "night", "rating": "4.83", "imageAlt": "Coral Bay Bungalow, Nusa Penida, Bali" },
              "bindings": { "imageSrc": { "name": "stayImage9", "purpose": "Picture of stay 9, house-exterior.jpg" }, "onHeartToggle": { "name": "toggleHeart9", "purpose": "Saves stay 9 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-10",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Vineyard Stone House", "metaLines": ["Tuscany, Italy", "Jan 4–6"], "price": "$2,400 HKD", "priceUnit": "night", "rating": "4.90", "imageAlt": "Vineyard Stone House, Tuscany, Italy" },
              "bindings": { "imageSrc": { "name": "stayImage10", "purpose": "Picture of stay 10, house-yard.jpg" }, "onHeartToggle": { "name": "toggleHeart10", "purpose": "Saves stay 10 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-11",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Alpine Lake Chalet", "metaLines": ["Interlaken, Switzerland", "Jan 11–13"], "price": "$2,800 HKD", "priceUnit": "night", "rating": "4.93", "imageAlt": "Alpine Lake Chalet, Interlaken, Switzerland" },
              "bindings": { "imageSrc": { "name": "stayImage11", "purpose": "Picture of stay 11, interior-sofa.jpg" }, "onHeartToggle": { "name": "toggleHeart11", "purpose": "Saves stay 11 or unsaves it again" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-12",
              "component": "Card",
              "props": { "type": "default", "width": 262, "title": "Desert Dome Retreat", "metaLines": ["Jaisalmer, India", "Jan 18–20"], "price": "$860 HKD", "priceUnit": "night", "rating": "4.77", "imageAlt": "Desert Dome Retreat, Jaisalmer, India" },
              "bindings": { "imageSrc": { "name": "stayImage12", "purpose": "Picture of stay 12, house-large.jpg" }, "onHeartToggle": { "name": "toggleHeart12", "purpose": "Saves stay 12 or unsaves it again" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "escape-toggle",
          "items": [
            {
              "id": "escape-button",
              "component": "Button",
              "props": { "variant": "primary" },
              "bindings": {
                "children": { "name": "offersLabel", "purpose": "The toggle label: Today's escape offers, or Hide escape offers while the offers show" },
                "onClick": { "name": "toggleOffers", "purpose": "Shows or hides the escape offers section below" }
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "escape-offers",
          "items": [
            {
              "id": "escape-heading",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "bindings": { "children": { "name": "offersHeading", "purpose": "Limited-time escape offers — book now while the offers show, empty while they are hidden" } },
              "states": ["default"]
            },
            {
              "id": "escape-card-a",
              "component": "Card",
              "props": { "type": "reservation", "title": "Palm Court Pool Villa · Ubud, Bali", "priceOriginal": "$2,900 HKD", "price": "$2,600 HKD", "priceUnit": "night", "rating": "4.96", "reviewCount": "112 reviews", "checkInLabel": "CHECK-IN", "checkIn": "Dec 18", "checkOutLabel": "CHECKOUT", "checkOut": "Dec 20", "guestsLabel": "GUESTS", "guests": "6 guests", "reserveLabel": "Reserve", "note": "You won't be charged yet", "lineItems": [ { "label": "2 nights × $2,600", "amount": "$5,200 HKD" }, { "label": "Cleaning fee", "amount": "$480 HKD" }, { "label": "Service fee", "amount": "$660 HKD" }, { "label": "Dry-season discount", "amount": "-$560 HKD", "tone": "success" } ], "totalLabel": "Total before taxes", "total": "$5,780 HKD" },
              "bindings": { "hidden": { "name": "offersHidden", "purpose": "True until the guest clicks the toggle button" } },
              "states": ["default"]
            },
            {
              "id": "escape-card-b",
              "component": "Card",
              "props": { "type": "reservation", "title": "Maple Garden Machiya · Arashiyama, Kyoto", "priceOriginal": "$1,700 HKD", "price": "$1,500 HKD", "priceUnit": "night", "rating": "4.88", "reviewCount": "86 reviews", "checkInLabel": "CHECK-IN", "checkIn": "Dec 5", "checkOutLabel": "CHECKOUT", "checkOut": "Dec 7", "guestsLabel": "GUESTS", "guests": "4 guests", "reserveLabel": "Reserve", "note": "You won't be charged yet", "lineItems": [ { "label": "2 nights × $1,500", "amount": "$3,000 HKD" }, { "label": "Cleaning fee", "amount": "$300 HKD" }, { "label": "Service fee", "amount": "$380 HKD" }, { "label": "Early-bird discount", "amount": "-$340 HKD", "tone": "success" } ], "totalLabel": "Total before taxes", "total": "$3,340 HKD" },
              "bindings": { "hidden": { "name": "offersHidden", "purpose": "True until the guest clicks the toggle button" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "favourites-heading",
          "items": [
            { "id": "favourites-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Guest favourites this season"], "states": ["default"] }
          ]
        },
        {
          "id": "favourites",
          "items": [
            { "id": "favourite-poolside", "component": "Callout", "props": { "type": "highlight", "lead": "Poolside escapes", "body": "Villas with a private pool rated 4.9 or higher." }, "states": ["default"] },
            { "id": "favourite-jungle", "component": "Callout", "props": { "type": "highlight", "lead": "Jungle retreats", "body": "Quiet hideaways under an hour from the airport." }, "states": ["default"] }
          ]
        },
        {
          "id": "footer-heading",
          "items": [
            { "id": "footer-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Explore more destinations"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-tabs",
          "items": [
            {
              "id": "destination-tabs",
              "component": "Tabs",
              "props": { "variant": "pill", "defaultTab": "popular", "items": [ { "id": "popular", "label": "Popular", "content": "" }, { "id": "outdoors", "label": "Outdoors", "content": "" }, { "id": "indoors", "label": "Indoors", "content": "" }, { "id": "experiences", "label": "Travel experiences", "content": "" } ] },
              "bindings": { "onTabChange": { "name": "handleTabChange", "purpose": "Remembers the selected footer tab so the options list below switches to that tab's four links" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer-options",
          "items": [
            { "id": "option-bali-villas", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "popularHidden", "purpose": "True unless the Popular tab is selected" } }, "children": ["Bali villas"], "states": ["default"] },
            { "id": "option-kyoto-machiya", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "popularHidden", "purpose": "True unless the Popular tab is selected" } }, "children": ["Kyoto machiya"], "states": ["default"] },
            { "id": "option-santorini-cliffside", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "popularHidden", "purpose": "True unless the Popular tab is selected" } }, "children": ["Santorini cliffside stays"], "states": ["default"] },
            { "id": "option-maldives-lagoon", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "popularHidden", "purpose": "True unless the Popular tab is selected" } }, "children": ["Maldives lagoon villas"], "states": ["default"] },
            { "id": "option-phuket-overwater", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "outdoorsHidden", "purpose": "True unless the Outdoors tab is selected" } }, "children": ["Phuket overwater homes"], "states": ["default"] },
            { "id": "option-nusa-penida", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "outdoorsHidden", "purpose": "True unless the Outdoors tab is selected" } }, "children": ["Nusa Penida bungalows"], "states": ["default"] },
            { "id": "option-interlaken-chalets", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "outdoorsHidden", "purpose": "True unless the Outdoors tab is selected" } }, "children": ["Interlaken chalets"], "states": ["default"] },
            { "id": "option-jaisalmer-domes", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "outdoorsHidden", "purpose": "True unless the Outdoors tab is selected" } }, "children": ["Jaisalmer desert domes"], "states": ["default"] },
            { "id": "option-tuscany-stone", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "indoorsHidden", "purpose": "True unless the Indoors tab is selected" } }, "children": ["Tuscany stone houses"], "states": ["default"] },
            { "id": "option-canggu-surf", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "indoorsHidden", "purpose": "True unless the Indoors tab is selected" } }, "children": ["Canggu surf stays"], "states": ["default"] },
            { "id": "option-chiang-mai-cabins", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "indoorsHidden", "purpose": "True unless the Indoors tab is selected" } }, "children": ["Chiang Mai cabins"], "states": ["default"] },
            { "id": "option-ubud-jungle", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "indoorsHidden", "purpose": "True unless the Indoors tab is selected" } }, "children": ["Ubud jungle retreats"], "states": ["default"] },
            { "id": "option-temple-tours", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "experiencesHidden", "purpose": "True unless the Travel experiences tab is selected" } }, "children": ["Temple sunrise tours"], "states": ["default"] },
            { "id": "option-rice-terrace", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "experiencesHidden", "purpose": "True unless the Travel experiences tab is selected" } }, "children": ["Rice-terrace trekking"], "states": ["default"] },
            { "id": "option-onsen-stays", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "experiencesHidden", "purpose": "True unless the Travel experiences tab is selected" } }, "children": ["Onsen stays"], "states": ["default"] },
            { "id": "option-food-tours", "component": "Link", "props": { "variant": "default" }, "bindings": { "hidden": { "name": "experiencesHidden", "purpose": "True unless the Travel experiences tab is selected" } }, "children": ["Food tours"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-help",
          "items": [
            { "id": "help-center", "component": "Link", "props": { "variant": "default" }, "children": ["Help Center"], "states": ["default"] },
            { "id": "help-aircover", "component": "Link", "props": { "variant": "default" }, "children": ["AirCover"], "states": ["default"] },
            { "id": "help-accessibility", "component": "Link", "props": { "variant": "default" }, "children": ["Accessibility"], "states": ["default"] },
            { "id": "help-cancelation", "component": "Link", "props": { "variant": "default" }, "children": ["Cancelation options"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-legal",
          "items": [
            { "id": "legal-copyright", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["© 2026 Airbnb, Inc."], "states": ["default"] },
            { "id": "legal-privacy", "component": "Link", "props": { "variant": "default" }, "children": ["Privacy"], "states": ["default"] },
            { "id": "legal-settings", "component": "Link", "props": { "variant": "default" }, "children": ["Settings"], "states": ["default"] },
            { "id": "legal-terms", "component": "Link", "props": { "variant": "default" }, "children": ["Terms"], "states": ["default"] }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "grid-template-columns": "minmax(0, 1fr)",
          "row-gap": "calc(var(--spacing) * 16)",
          "max-width": "none",
          "margin-inline": "auto",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "header": { "margin-inline": "calc(var(--spacing) * -20)", "position": "relative", "grid-row": "1", "grid-column": "1" },
        "hero-photo": { "margin-inline": "calc(var(--spacing) * -20)", "overflow": "hidden", "height": "calc(var(--spacing) * 95)", "grid-row": "1", "grid-column": "1" },
        "hero-background": { "width": "100%", "height": "auto" },
        "hero-copy": { "grid-row": "2", "grid-column": "1" },
        "hero-search": { "display": "flex", "justify-content": "center", "align-items": "center", "align-self": "center", "position": "relative", "grid-row": "1", "grid-column": "1" },
        "stay-list": { "max-width": "calc(var(--spacing) * 280)", "margin-inline": "auto", "display": "grid", "grid-template-columns": "repeat(4, minmax(0, 1fr))", "column-gap": "calc(var(--spacing) * 6)", "row-gap": "calc(var(--spacing) * 6)", "justify-content": "center", "grid-row": "3", "grid-column": "1" },
        "escape-toggle": { "display": "flex", "justify-content": "center", "grid-row": "4", "grid-column": "1" },
        "escape-offers": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)", "justify-items": "center", "grid-row": "5", "grid-column": "1" },
        "favourites-heading": { "grid-row": "6", "grid-column": "1" },
        "favourites": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)", "grid-row": "7", "grid-column": "1" },
        "footer-heading": { "grid-row": "8", "grid-column": "1" },
        "footer-tabs": { "grid-row": "9", "grid-column": "1" },
        "footer-options": { "display": "grid", "grid-template-columns": "repeat(4, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)", "grid-row": "10", "grid-column": "1" },
        "footer-help": { "display": "flex", "gap": "calc(var(--spacing) * 6)", "grid-row": "11", "grid-column": "1" },
        "footer-legal": { "display": "flex", "gap": "calc(var(--spacing) * 6)", "align-items": "center", "grid-row": "12", "grid-column": "1" }
      },
      "media": []
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Palm Court Pool Villa · Airbnb",
      "evidence": "my-docs/specs/plan.md ListingDetail sections, reservation/review/things-to-know data; my-docs/specs/spec.md Stories 9-14 and FR-027..FR-051; chat answers 2026-12-13 (Q-01..Q-14); Figma frame 2520:1264 saved as my-website/figma/ListingDetail.png (the saved picture rendered blank, so sizes come from the documents).",
      "responsive": "Desktop only, chosen in chat (Q-11): one 1440x1024 Figma frame; the information row keeps the 80px gap and the Reservation card's own 373px width, and at the 1280px cap the text column took the remaining 667px (Q-13); no media entries because the documents define no smaller breakpoint. From revision 15 the root is fluid (max-width none) inside the 80px page margins: the header bleeds to the true viewport edge, and because the text column is the row's only 1fr column it now widens with the window — 827px at a 1440 window and 1307px at 1920 instead of Q-13's 667px, which the student's revision 15 instruction accepts for every section outside the named full-bleed ones (Q-41).",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "main-nav",
              "component": "Navigation",
              "props": { "type": "main", "logoAlt": "Airbnb", "anywhereLabel": "Anywhere", "anyWeekLabel": "Any week", "addGuestsLabel": "Add guests" },
              "bindings": {
                "logoSrc": { "name": "logoImage", "purpose": "The header logo picture logo.png from my-assets/images" },
                "hostLabel": { "name": "hostLabel", "purpose": "Log in while signed out, ABC once the avatar has been clicked" },
                "avatarSrc": { "name": "avatarImage", "purpose": "Nothing while signed out, so the reconstructed silhouette shows; users-icon7.png from my-assets/images once signed in" },
                "onAvatarClick": { "name": "toggleSignedIn", "purpose": "Signs the guest in as ABC or out again; it navigates nowhere" },
                "onMenuToggle": { "name": "toggleMenu", "purpose": "Shows the header Drop Down while it is hidden and hides it while it is showing" }
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "header-menu",
          "items": [
            {
              "id": "header-dropdown",
              "component": "Dropdown",
              "props": { "placeholder": "Menu", "items": [ { "value": "help", "label": "Help" }, { "value": "more", "label": "More" }, { "value": "information-centre", "label": "Information Centre" } ] },
              "bindings": { "hidden": { "name": "menuHidden", "purpose": "True until the guest clicks the header's hamburger button" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "back-home",
          "items": [
            { "id": "back-home-link", "component": "Link", "props": { "variant": "default", "href": "/" }, "children": ["← Back to stays"], "states": ["default"] }
          ]
        },
        {
          "id": "photo-grid",
          "items": [
            { "id": "photo-main", "image": "detail-house-front", "alt": "Palm Court Pool Villa front and pool courtyard" },
            { "id": "photo-living", "image": "detail-living-room", "alt": "Palm Court Pool Villa living room" },
            { "id": "photo-bedroom", "image": "detail-bedroom", "alt": "Palm Court Pool Villa bedroom" },
            { "id": "photo-kitchen", "image": "detail-kitchen", "alt": "Palm Court Pool Villa kitchen" },
            { "id": "photo-bath", "image": "detail-bathroom", "alt": "Palm Court Pool Villa bathroom" }
          ]
        },
        {
          "id": "show-all-photos",
          "items": [
            {
              "id": "show-photos-button",
              "component": "Button",
              "props": { "variant": "tertiary", "size": "s" },
              "bindings": { "onClick": { "name": "openPhotos", "purpose": "Opens the full-screen photo overlay with the 5 photos in grid order" } },
              "children": ["Show all photos"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "info-left",
          "items": [
            { "id": "listing-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "children": ["Palm Court Pool Villa"], "states": ["default"] },
            { "id": "listing-kind", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["Entire pool villa in Ubud, Bali · Peliatan"], "states": ["default"] },
            { "id": "listing-capacity", "component": "Text", "props": { "as": "p", "variant": "body", "tone": "secondary" }, "children": ["8 guests · 4 bedrooms · 5 beds · 3 baths"], "states": ["default"] },
            { "id": "listing-rating", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["4.96 · 112 reviews"], "states": ["default"] },
            {
              "id": "see-all-reviews",
              "component": "Button",
              "props": { "variant": "tertiary", "size": "s" },
              "children": ["See all reviews"],
              "states": ["default"]
            },
            { "id": "listing-price", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["$2,900 HKD", " ", "$2,600 HKD night"], "states": ["default"] },
            { "id": "listing-description", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["A private pool villa set in a walled garden on the edge of the rice fields. The courtyard opens from the living room to a 12-metre lap pool, and the upper terrace looks across the jungle canopy to the river valley."], "states": ["default"] },
            { "id": "sleeping-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Sleeping arrangements"], "states": ["default"] },
            {
              "id": "sleep-1",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "sleep1Selected", "purpose": "True while Bedroom 1 is the selected sleeping arrangement" }, "onSelectedChange": { "name": "selectSleep1", "purpose": "Selects Bedroom 1 and returns the other three options to normal" } },
              "children": ["Bedroom 1 — 1 king bed"],
              "states": ["default"]
            },
            {
              "id": "sleep-2",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "sleep2Selected", "purpose": "True while Bedroom 2 is the selected sleeping arrangement" }, "onSelectedChange": { "name": "selectSleep2", "purpose": "Selects Bedroom 2 and returns the other three options to normal" } },
              "children": ["Bedroom 2 — 2 single beds"],
              "states": ["default"]
            },
            {
              "id": "sleep-3",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "sleep3Selected", "purpose": "True while Bedroom 3 is the selected sleeping arrangement" }, "onSelectedChange": { "name": "selectSleep3", "purpose": "Selects Bedroom 3 and returns the other three options to normal" } },
              "children": ["Bedroom 3 — 1 queen bed"],
              "states": ["default"]
            },
            {
              "id": "sleep-4",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "sleep4Selected", "purpose": "True while the living area is the selected sleeping arrangement" }, "onSelectedChange": { "name": "selectSleep4", "purpose": "Selects the living area and returns the other three options to normal" } },
              "children": ["Living area — 1 sofa bed"],
              "states": ["default"]
            },
            { "id": "where-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Where you'll be"], "states": ["default"] },
            { "id": "where-text", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["Peliatan, Ubud — 15 minutes to Ubud centre by scooter."], "states": ["default"] },
            {
              "id": "open-map",
              "component": "Link",
              "props": { "variant": "default", "external": true, "href": "https://www.google.com/maps/search/?api=1&query=Palm+Court+Pool+Villa,+Ubud,+Bali" },
              "children": ["Open in Google Maps"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "info-host",
          "items": [
            { "id": "host-avatar", "image": "users-icon4", "alt": "Wayan, the host" },
            { "id": "host-line", "component": "Text", "props": { "as": "span", "variant": "body" }, "children": ["Hosted by Wayan · Superhost · 6 years of hosting"], "states": ["default"] },
            {
              "id": "message-host",
              "component": "Button",
              "props": { "variant": "tertiary", "size": "s" },
              "bindings": {
                "children": { "name": "messageHostLabel", "purpose": "Message host, or the sent text after the guest clicks it" },
                "onClick": { "name": "messageHost", "purpose": "Replaces the link text with Message sent — Wayan usually replies within an hour." }
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "info-right",
          "items": [
            {
              "id": "reservation-card",
              "component": "Card",
              "props": { "type": "reservation", "priceOriginal": "$2,900 HKD", "price": "$2,600 HKD", "priceUnit": "night", "rating": "4.96", "reviewCount": "112 reviews", "checkInLabel": "CHECK-IN", "checkIn": "Dec 18", "checkOutLabel": "CHECKOUT", "checkOut": "Dec 20", "guestsLabel": "GUESTS", "guests": "6 guests", "reserveLabel": "Reserve", "lineItems": [ { "label": "2 nights × $2,600", "amount": "$5,200 HKD" }, { "label": "Cleaning fee", "amount": "$480 HKD" }, { "label": "Service fee", "amount": "$660 HKD" }, { "label": "Dry-season discount", "amount": "-$560 HKD", "tone": "success" } ], "totalLabel": "Total before taxes", "total": "$5,780 HKD" },
              "bindings": {
                "note": { "name": "reservationNote", "purpose": "The note under the Reserve block: the documented default, and the confirmation sentence once Reserve has been clicked. Page state, so a reload returns to the default" },
                "onReserveClick": { "name": "reserveStay", "purpose": "Marks the stay reserved, which swaps the note and nothing else: the struck price, the price, the four fee rows and the total all stay as they are" }
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reviews-heading",
          "items": [
            { "id": "reviews-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["4.96 · Overall rating"], "states": ["default"] }
          ]
        },
        {
          "id": "reviews-scale",
          "items": [
            {
              "id": "rating-scale",
              "component": "Review",
              "props": { "type": "scale", "scales": [ { "label": "Cleanliness", "value": 4.9 }, { "label": "Accuracy", "value": 5.0 }, { "label": "Check-in", "value": 4.9 }, { "label": "Communication", "value": 4.9 }, { "label": "Location", "value": 4.8 }, { "label": "Value", "value": 4.9 } ] },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reviews-filters",
          "items": [
            {
              "id": "filter-cleanliness",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "dimCleanlinessSelected", "purpose": "True while the Cleanliness filter is on" }, "onSelectedChange": { "name": "toggleDimCleanliness", "purpose": "Turns the Cleanliness filter on or off and refilters the review rows" } },
              "children": ["Cleanliness"],
              "states": ["default"]
            },
            {
              "id": "filter-accuracy",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "dimAccuracySelected", "purpose": "True while the Accuracy filter is on" }, "onSelectedChange": { "name": "toggleDimAccuracy", "purpose": "Turns the Accuracy filter on or off and refilters the review rows" } },
              "children": ["Accuracy"],
              "states": ["default"]
            },
            {
              "id": "filter-checkin",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "dimCheckinSelected", "purpose": "True while the Check-in filter is on" }, "onSelectedChange": { "name": "toggleDimCheckin", "purpose": "Turns the Check-in filter on or off and refilters the review rows" } },
              "children": ["Check-in"],
              "states": ["default"]
            },
            {
              "id": "filter-communication",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "dimCommunicationSelected", "purpose": "True while the Communication filter is on" }, "onSelectedChange": { "name": "toggleDimCommunication", "purpose": "Turns the Communication filter on or off and refilters the review rows" } },
              "children": ["Communication"],
              "states": ["default"]
            },
            {
              "id": "filter-location",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "dimLocationSelected", "purpose": "True while the Location filter is on" }, "onSelectedChange": { "name": "toggleDimLocation", "purpose": "Turns the Location filter on or off and refilters the review rows" } },
              "children": ["Location"],
              "states": ["default"]
            },
            {
              "id": "filter-value",
              "component": "Tile",
              "props": { "variant": "selectable" },
              "bindings": { "selected": { "name": "dimValueSelected", "purpose": "True while the Value filter is on" }, "onSelectedChange": { "name": "toggleDimValue", "purpose": "Turns the Value filter on or off and refilters the review rows" } },
              "children": ["Value"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "review-pair-1",
          "items": [
            { "id": "tag-mei", "component": "Tag", "props": { "tone": "neutral", "size": "sm" }, "bindings": { "hidden": { "name": "review1Hidden", "purpose": "True when no selected dimension matches Mei's review" } }, "children": ["Cleanliness"], "states": ["default"] },
            {
              "id": "review-mei",
              "component": "Review",
              "props": { "type": "review", "name": "Mei", "date": "November 2026", "rating": "5", "body": "The pool courtyard is exactly like the photos — we spent the whole sunset on the deck. Kitchen is properly equipped for cooking for a group.", "avatarAlt": "Mei" },
              "bindings": { "avatarSrc": { "name": "reviewAvatar1", "purpose": "Mei's avatar picture users-icon1.png" }, "hidden": { "name": "review1Hidden", "purpose": "True when no selected dimension matches Mei's review" } },
              "states": ["default"]
            },
            { "id": "tag-daniel", "component": "Tag", "props": { "tone": "neutral", "size": "sm" }, "bindings": { "hidden": { "name": "review2Hidden", "purpose": "True when no selected dimension matches Daniel's review" } }, "children": ["Check-in"], "states": ["default"] },
            {
              "id": "review-daniel",
              "component": "Review",
              "props": { "type": "review", "name": "Daniel", "date": "October 2026", "rating": "5", "body": "Wayan left us a welcome offering and clear gate instructions. Quiet at night, jungle sounds in the morning.", "avatarAlt": "Daniel" },
              "bindings": { "avatarSrc": { "name": "reviewAvatar2", "purpose": "Daniel's avatar picture users-icon2.png" }, "hidden": { "name": "review2Hidden", "purpose": "True when no selected dimension matches Daniel's review" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "review-pair-2",
          "items": [
            { "id": "tag-sofia", "component": "Tag", "props": { "tone": "neutral", "size": "sm" }, "bindings": { "hidden": { "name": "review3Hidden", "purpose": "True when no selected dimension matches Sofia's review" } }, "children": ["Location"], "states": ["default"] },
            {
              "id": "review-sofia",
              "component": "Review",
              "props": { "type": "review", "name": "Sofia", "date": "October 2026", "rating": "4", "body": "Lovely escape, only downside is you really need a scooter or car — the nearest café is a 10-minute drive.", "avatarAlt": "Sofia" },
              "bindings": { "avatarSrc": { "name": "reviewAvatar3", "purpose": "Sofia's avatar picture users-icon3.png" }, "hidden": { "name": "review3Hidden", "purpose": "True when no selected dimension matches Sofia's review" } },
              "states": ["default"]
            },
            { "id": "tag-aiko", "component": "Tag", "props": { "tone": "neutral", "size": "sm" }, "bindings": { "hidden": { "name": "review4Hidden", "purpose": "True when no selected dimension matches Aiko's review" } }, "children": ["Value"], "states": ["default"] },
            {
              "id": "review-aiko",
              "component": "Review",
              "props": { "type": "review", "name": "Aiko", "date": "September 2026", "rating": "5", "body": "Booked for a birthday trip and it was perfect — the BBQ deck and pool lights at night are magical.", "avatarAlt": "Aiko" },
              "bindings": { "avatarSrc": { "name": "reviewAvatar4", "purpose": "Aiko's avatar picture users-icon5.png" }, "hidden": { "name": "review4Hidden", "purpose": "True when no selected dimension matches Aiko's review" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "review-pair-3",
          "items": [
            { "id": "tag-tom", "component": "Tag", "props": { "tone": "neutral", "size": "sm" }, "bindings": { "hidden": { "name": "review5Hidden", "purpose": "True when no selected dimension matches Tom's review" } }, "children": ["Communication"], "states": ["default"] },
            {
              "id": "review-tom",
              "component": "Review",
              "props": { "type": "review", "name": "Tom", "date": "September 2026", "rating": "5", "body": "Spotless villa, friendly staff, and the gate code arrived early. Would return.", "avatarAlt": "Tom" },
              "bindings": { "avatarSrc": { "name": "reviewAvatar5", "purpose": "Tom's avatar picture users-icon6.png" }, "hidden": { "name": "review5Hidden", "purpose": "True when no selected dimension matches Tom's review" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reviews-more",
          "items": [
            {
              "id": "show-all-reviews",
              "component": "Button",
              "props": { "variant": "tertiary" },
              "bindings": { "onClick": { "name": "showAllReviewsMessage", "purpose": "Shows the review-count note under the button" } },
              "children": ["Show all 112 reviews"],
              "states": ["default"]
            },
            {
              "id": "reviews-message",
              "component": "Text",
              "props": { "as": "p", "variant": "body-sm", "tone": "secondary" },
              "bindings": { "children": { "name": "reviewsMessage", "purpose": "Showing 5 of 112 reviews. after Show all 112 reviews is clicked, and empty before it" } },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "things-to-know",
          "items": [
            { "id": "know-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Things to know"], "states": ["default"] },
            { "id": "know-checkin-head", "component": "Text", "props": { "as": "h3", "variant": "body" }, "children": ["Check-in time"], "states": ["default"] },
            { "id": "know-checkin-body", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["After 3:00 pm. Self check-in with a gate code sent the day before."], "states": ["default"] },
            { "id": "know-booking-head", "component": "Text", "props": { "as": "h3", "variant": "body" }, "children": ["Booking conditions"], "states": ["default"] },
            { "id": "know-booking-body", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["Free cancellation for 48 hours."], "states": ["default"] },
            {
              "id": "know-booking-toggle",
              "component": "Button",
              "props": { "variant": "tertiary", "size": "s" },
              "bindings": {
                "children": { "name": "bookingToggleLabel", "purpose": "See more, or See less while the two extra booking lines show" },
                "onClick": { "name": "toggleBooking", "purpose": "Expands or collapses the two documented booking condition lines" }
              },
              "states": ["default"]
            },
            {
              "id": "know-booking-extra-1",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "bindings": { "children": { "name": "bookingExtra1", "purpose": "A refundable security deposit of $800 HKD is required, returned within 7 days after checkout. while expanded, empty while collapsed" } },
              "states": ["default"]
            },
            {
              "id": "know-booking-extra-2",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "bindings": { "children": { "name": "bookingExtra2", "purpose": "Main guests must be 18 or older; children are welcome. while expanded, empty while collapsed" } },
              "states": ["default"]
            },
            { "id": "know-rules-head", "component": "Text", "props": { "as": "h3", "variant": "body" }, "children": ["House rules"], "states": ["default"] },
            { "id": "know-rules-body", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["No smoking indoors. No parties. Pool open 7:00 am–10:00 pm."], "states": ["default"] },
            {
              "id": "know-rules-toggle",
              "component": "Button",
              "props": { "variant": "tertiary", "size": "s" },
              "bindings": {
                "children": { "name": "rulesToggleLabel", "purpose": "See more, or See less while the two extra house rule lines show" },
                "onClick": { "name": "toggleRules", "purpose": "Expands or collapses the two documented house rule lines" }
              },
              "states": ["default"]
            },
            {
              "id": "know-rules-extra-1",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "bindings": { "children": { "name": "rulesExtra1", "purpose": "Quiet hours are 10:00 pm to 8:00 am. while expanded, empty while collapsed" } },
              "states": ["default"]
            },
            {
              "id": "know-rules-extra-2",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "bindings": { "children": { "name": "rulesExtra2", "purpose": "Extra guests are not allowed without asking the host first. while expanded, empty while collapsed" } },
              "states": ["default"]
            },
            { "id": "know-safety-head", "component": "Text", "props": { "as": "h3", "variant": "body" }, "children": ["Safety & property details"], "states": ["default"] },
            { "id": "know-safety-body", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["Smoke alarms, first-aid kit and a pool depth marker are on site."], "states": ["default"] }
          ]
        },
        {
          "id": "footer-breadcrumb",
          "items": [
            { "id": "crumb-home", "component": "Link", "props": { "variant": "default", "href": "/" }, "children": ["Airbnb"], "states": ["default"] },
            { "id": "crumb-sep-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": [">"], "states": ["default"] },
            { "id": "crumb-ubud", "component": "Link", "props": { "variant": "default" }, "children": ["Ubud, Bali"], "states": ["default"] },
            { "id": "crumb-sep-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": [">"], "states": ["default"] },
            { "id": "crumb-peliatan", "component": "Link", "props": { "variant": "default" }, "children": ["Peliatan"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-help",
          "items": [
            { "id": "help-center", "component": "Link", "props": { "variant": "default" }, "children": ["Help Center"], "states": ["default"] },
            { "id": "help-aircover", "component": "Link", "props": { "variant": "default" }, "children": ["AirCover"], "states": ["default"] },
            { "id": "help-cancellation", "component": "Link", "props": { "variant": "default" }, "children": ["Cancellation options"], "states": ["default"] },
            { "id": "help-report", "component": "Link", "props": { "variant": "default" }, "children": ["Report this listing"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-legal",
          "items": [
            { "id": "legal-copyright", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "children": ["© 2026 Airbnb, Inc."], "states": ["default"] },
            { "id": "legal-privacy", "component": "Link", "props": { "variant": "default" }, "children": ["Privacy"], "states": ["default"] },
            { "id": "legal-settings", "component": "Link", "props": { "variant": "default" }, "children": ["Settings"], "states": ["default"] },
            { "id": "legal-terms", "component": "Link", "props": { "variant": "default" }, "children": ["Terms"], "states": ["default"] }
          ]
        },
        {
          "id": "photo-overlay",
          "items": [
            {
              "id": "photos-modal",
              "component": "Modal",
              "props": { "size": "lg" },
              "bindings": {
                "open": { "name": "photosOpen", "purpose": "True while the full-screen photo overlay is open" },
                "onClose": { "name": "closePhotos", "purpose": "Closes the overlay and returns to the page" }
              },
              "children": [
                { "id": "overlay-photo-1", "image": "detail-house-front", "alt": "Palm Court Pool Villa front and pool courtyard" },
                { "id": "overlay-photo-2", "image": "detail-living-room", "alt": "Palm Court Pool Villa living room" },
                { "id": "overlay-photo-3", "image": "detail-bedroom", "alt": "Palm Court Pool Villa bedroom" },
                { "id": "overlay-photo-4", "image": "detail-kitchen", "alt": "Palm Court Pool Villa kitchen" },
                { "id": "overlay-photo-5", "image": "detail-bathroom", "alt": "Palm Court Pool Villa bathroom" },
                {
                  "id": "overlay-close",
                  "component": "IconButton",
                  "props": { "variant": "ghost", "label": "Close the photo overlay" },
                  "bindings": { "onClick": { "name": "closePhotos", "purpose": "Closes the overlay and returns to the page" } },
                  "children": [
                    { "id": "overlay-close-icon", "component": "Icon", "props": { "name": "close", "decorative": true }, "states": ["default"] }
                  ],
                  "states": ["default"]
                }
              ],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "position": "relative",
          "display": "grid",
          "grid-template-columns": "minmax(0, 1fr) calc(var(--spacing) * 93.25)",
          "column-gap": "calc(var(--spacing) * 20)",
          "row-gap": "calc(var(--spacing) * 16)",
          "max-width": "none",
          "margin-inline": "auto",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "header": { "margin-block": "0 calc(var(--spacing) * -14)", "margin-inline": "calc(var(--spacing) * -20)", "grid-row": "1", "grid-column": "1 / -1" },
        "header-menu": { "position": "absolute", "top": "calc(var(--spacing) * 20.25)", "right": "calc(var(--spacing) * 20)" },
        "back-home": { "grid-row": "2", "grid-column": "1 / -1" },
        "photo-grid": { "margin-block": "calc(var(--spacing) * -14) 0", "display": "grid", "grid-template-columns": "repeat(6, minmax(0, 1fr))", "grid-template-rows": "repeat(2, calc(var(--spacing) * 72))", "gap": "calc(var(--spacing) * 2)", "grid-row": "3", "grid-column": "1 / -1" },
        "photo-main": { "grid-column": "1 / 5", "grid-row": "1 / 3", "width": "100%", "height": "100%" },
        "photo-living": { "grid-column": "5", "grid-row": "1", "width": "100%", "height": "100%" },
        "photo-bedroom": { "grid-column": "6", "grid-row": "1", "width": "100%", "height": "100%" },
        "photo-kitchen": { "grid-column": "5", "grid-row": "2", "width": "100%", "height": "100%" },
        "photo-bath": { "grid-column": "6", "grid-row": "2", "width": "100%", "height": "100%" },
        "show-all-photos": { "display": "flex", "justify-content": "flex-end", "grid-row": "4", "grid-column": "1 / -1" },
        "info-left": { "display": "grid", "grid-template-columns": "minmax(0, 1fr)", "row-gap": "calc(var(--spacing) * 3)", "grid-row": "5", "grid-column": "1" },
        "info-host": { "display": "flex", "gap": "calc(var(--spacing) * 3)", "align-items": "center", "grid-row": "6", "grid-column": "1" },
        "host-avatar": { "width": "calc(var(--spacing) * 12)", "height": "calc(var(--spacing) * 12)", "flex-shrink": "0" },
        "info-right": { "align-self": "start", "grid-row": "5 / 8", "grid-column": "2" },
        "reviews-heading": { "grid-row": "8", "grid-column": "1 / -1" },
        "reviews-scale": { "grid-row": "9", "grid-column": "1" },
        "reviews-filters": { "display": "flex", "flex-direction": "column", "flex-wrap": "wrap", "gap": "calc(var(--spacing) * 2)", "align-content": "flex-start", "align-self": "start", "grid-row": "9", "grid-column": "2" },
        "review-pair-1": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "grid-template-rows": "repeat(2, minmax(0, auto))", "grid-auto-flow": "column", "column-gap": "calc(var(--spacing) * 6)", "row-gap": "calc(var(--spacing) * 1)", "justify-items": "start", "align-items": "start", "grid-row": "10", "grid-column": "1 / -1" },
        "review-pair-2": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "grid-template-rows": "repeat(2, minmax(0, auto))", "grid-auto-flow": "column", "column-gap": "calc(var(--spacing) * 6)", "row-gap": "calc(var(--spacing) * 1)", "justify-items": "start", "align-items": "start", "grid-row": "11", "grid-column": "1 / -1" },
        "review-pair-3": { "display": "grid", "grid-template-columns": "minmax(0, 1fr)", "grid-template-rows": "repeat(2, minmax(0, auto))", "row-gap": "calc(var(--spacing) * 1)", "justify-items": "start", "align-items": "start", "grid-row": "12", "grid-column": "1 / -1" },
        "reviews-more": { "display": "grid", "grid-template-columns": "minmax(0, 1fr)", "row-gap": "calc(var(--spacing) * 2)", "justify-items": "start", "grid-row": "13", "grid-column": "1 / -1" },
        "things-to-know": { "display": "grid", "grid-template-columns": "minmax(0, 1fr)", "row-gap": "calc(var(--spacing) * 2)", "grid-row": "14", "grid-column": "1 / -1" },
        "footer-breadcrumb": { "display": "flex", "gap": "calc(var(--spacing) * 2)", "align-items": "center", "grid-row": "15", "grid-column": "1 / -1" },
        "footer-help": { "display": "flex", "gap": "calc(var(--spacing) * 6)", "grid-row": "16", "grid-column": "1 / -1" },
        "footer-legal": { "display": "flex", "gap": "calc(var(--spacing) * 6)", "align-items": "center", "grid-row": "17", "grid-column": "1 / -1" },
        "photo-overlay": { "grid-row": "18", "grid-column": "1 / -1" },
        "overlay-photo-1": { "width": "100%", "height": "auto" },
        "overlay-photo-2": { "width": "100%", "height": "auto" },
        "overlay-photo-3": { "width": "100%", "height": "auto" },
        "overlay-photo-4": { "width": "100%", "height": "auto" },
        "overlay-photo-5": { "width": "100%", "height": "auto" }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | plan.md Home + ListingDetail section tables, stay/escape/review/things-to-know data, footer tab options; spec.md FR-001..FR-051; every picture name checked against my-assets/images (12 stay photos, 5 detail photos, 6 avatars, logo, navigation-background) | The escape offer review count uses Card's own reviewCount slot (no separate Link; the documents give it no action). Review dimension Tags sit above their review inside each pair grid, because Review has no tag slot and page CSS cannot place parts. | Nav words given in chat: pill Anywhere / Any week / Add guests; hero values Anywhere / Add dates / Add dates / Add guests |
| Parts, public props, eligible scope and versions | Catalog of 2026-12-14 for Navigation (revision 3) and Card (revisions 5 to 9), re-hashed after those part revisions, and Dropdown added as an unchanged starter with full public API; the other eleven parts keep the catalog of 2026-12-13, with every tokens hash moved to the current f7a53a61 value | Show/hide is carried by the native hidden attribute bound to page state on the parts that accept native attributes (Card, Dropdown, Link, Review, Tag, Tile), because sections cannot be conditional in the generator. Text has no native attributes, so its six show/hide items (the escape offers heading, the review-count note and the four expandable lines) take their words from a children data slot: the exact text, or empty while hidden. Sleeping options and review filters use Tile selectable (it has selected + onSelectedChange); Button has no selected prop. | Q-03 Tile link on first card, superseded by Q-25; Q-04 Tile selectable; Q-08 Tag beside the row; Q-09 Modal + IconButton for the photo overlay; Q-15 drops the floating window |
| Routes, events, and real/demo outcomes | / and /listing from plan.md; every documented action mapped to a binding in the page-spec; all outcomes are local page state and copy from the documents | "See all reviews", "Message host" and the two "See more" toggles are Buttons (actions), following the Q-07 answer; Links keep only real navigation (/, Google Maps). Revision 7 wires the five behaviors Q-01 to Q-03 had to leave out, because the parts now carry them: hero typing through onSearchChange, avatar sign-in through onAvatarClick on both headers, the heart through heartSaved and onHeartToggle on eleven stay cards, the Reserve click through onReserveClick whose only outcome is the note line, and the header Drop Down shown and hidden by onMenuToggle. Card 1 links through Card's own href instead of a clickable Tile wrapper. Every outcome stays in page state with documented copy, so nothing is stored and a reload clears it. The three scroll behaviors (See all reviews scrolling, and the floating window's show / scroll-up / close) are left out per Q-15 because the kit's page check forbids direct DOM access; "See all reviews" stays as a Button that only shows its label. | Q-01, Q-02 and Q-03 superseded by Q-20; Q-07 kit Buttons |
| Layout tokens, viewports and responsive behavior | Documents: 80px page margins, 64px between sections, 24px card gaps, 1120px widest content, 4 cards per row, 8px photo gaps, 280px floating window, 24px inset; tokens.css supplies --spacing 4px, so every length is calc(var(--spacing) * n) | The hero photo spans the 1120px content at its natural aspect: page CSS allows layout properties only, so no object-fit, no bottom radius and no dark overlay. The hidden escape offers leave one empty 64px row. "Show all photos" sits right-aligned under the photo grid because parts cannot be placed over images. | Q-06 photo and Text, no overlay; Q-10 both numbers, no strike; Q-11 desktop only; Q-13 one 1120px content width; Q-14 photo band, words below |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Hero search: Navigation expanded is presentational (no inputs, no callbacks). Choices: Figma bar with no typing / a real kit search field / change Navigation. Impact: FR-007..FR-009 stay or go. | Figma bar, no typing (chosen in chat) | answered |
| Q-02 | Header actions: Navigation has no callback, href or menu slot. Choices: header shows only / add IconButton + Drop Down + Link / change Navigation. Impact: FR-004, FR-029 avatar and logo, FR-030. | Header shows only (chosen in chat) | answered |
| Q-03 | Stay cards: Card has no href, its heart is not a button and its Reserve block is not a button. Choices: clickable Tile around the first card / cards show only / change Card. Impact: FR-011, FR-012, FR-016, FR-040. | Tile link on first card (chosen in chat) | answered |
| Q-04 | Selected look for the 6 review filters and 4 sleeping options: Button has no selected prop. Choices: Tile selectable / Button variant swap / no selection. Impact: FR-036, FR-042. | Tile selectable (chosen in chat) | answered |
| Q-05 | Standalone star icons: kit Icon has only add, close, search. Choices: number only / add review-card-star.svg to Icon. Impact: the star half of FR-023 for two lines. | Number only, no star (chosen in chat) | answered |
| Q-06 | Hero overlay and white text: page CSS cannot set colors and Text has no white tone. Choices: photo and Text with no overlay / Text on a Tile / change Text. Impact: FR-005 overlay and white text. | Photo and Text, no overlay (chosen in chat) | answered |
| Q-07 | "Message host" and the two "See more" items run actions but are worded as links; a Link without href is not focusable. Choices: kit Buttons / keep as Links / show only. Impact: FR-035, FR-044 and their keyboard access. | Kit Buttons (chosen in chat) | answered |
| Q-08 | Review dimension tag: Review has no tag prop and no children slot. Choices: kit Tag beside the row / leave the tag out / change Review. Impact: the tag half of FR-041. | Kit Tag beside the row (chosen in chat) | answered |
| Q-09 | Photo overlay and floating window are not kit parts in FR-050's list. Choices: build both with Modal + Tile + IconButton / only the overlay / only the window / leave both out. Impact: FR-032, FR-047, FR-048. | Build both with kit parts (chosen in chat) | answered |
| Q-10 | Struck price in the /listing text column: a line-through is typography, which page CSS cannot set. Choices: both numbers with no strike / old price only in the card / change Text. Impact: FR-033 strike. | Both numbers, no strike (chosen in chat) | answered |
| Q-11 | Smaller screens: documents and both Figma frames are desktop only. Choices: desktop only / stack with student-given values. Impact: media entries. | Desktop only (chosen in chat) | answered |
| Q-12 | Words the two navigation bars show that the documents never give (pill labels, hero cell values); the saved Figma pictures are blank. Choices: leave empty / student gives the words. Impact: header and hero copy. | Anywhere / Any week / Add guests; Where Anywhere, Check in Add dates, Check out Add dates, Who Add guests (given in chat) | answered |
| Q-13 | /listing information row: 704 + 80 + 373 = 1157 but the widest content is 1120. Choices: one 1120px content width with a 667px text column / exact 704px column in a 1157px row. Impact: FR-049 widths. | One 1120px content width (chosen in chat) | answered |
| Q-14 | Hero composition: the page model can only place sections and images with CSS, so parts cannot be painted over the photo. Choices: photo band with words below / no photo. Impact: FR-005 composition. | Photo band, words below (chosen in chat) | answered |
| Q-15 | Scroll behaviors: the kit's page check (P05) forbids direct DOM access, so "See all reviews" cannot scroll to the Reviews section and the floating window cannot appear on scroll or scroll back to the card. Choices: drop the scroll behaviors (no floating window, "See all reviews" shows only) / keep the window always shown / stop and show the instructor. Impact: FR-034, FR-047, FR-048. | Drop the scroll behaviors (chosen in chat) | answered |
| Q-16 | Rendered-page review of revision 3 (2026-12-13): the approved layout gives the host picture no size, so users-icon4.png renders at its natural size (a full-column portrait), and the Reservation card sits on its own row below the text column, so it is neither beside the text column nor beside it while scrolling, against the documents' "right column beside the text column … stays visible while scrolling within the information row". Choices: fix both in revision 4 (host picture 48px, card spanning the information rows in the 373px column, sticky) / fix only the host picture / leave revision 3 as approved. Impact: FR-033 host avatar size, FR-038 card placement. | Fix both in revision 4 (chosen in chat) | answered |
| Q-17 | Stay-card geometry (2026-12-13): the Card part's type="default" is 303px wide from its Figma variant 238:2494, but four per row inside the 1120px content band gives 262px columns, so every card overflowed its column and covered its neighbour; page CSS may not override .ds-* widths. Choices: keep the 303px cards and centre a 1284px stay grid (four fixed 303px columns, 24px gaps) inside the 1440px frame / make the Card part fill its cell (separate Card plan plus the student's own ds:review) / three 303px cards per row. Impact: FR-010 grid geometry, the documented 1120px band on Home. | Keep 303px cards, widen Home's stay band (chosen in chat) | answered |
| Q-18 | Photo clipping and hero layering (2026-12-13): the kit's page-CSS allowlist (scripts/lib/page-plan.mjs layoutProperties) rejects object-fit and z-index, so the requested "object-fit: cover" and explicit stacking cannot enter a page plan. Choices: clip with fixed-size containers, overflow hidden and width-filling top-anchored images, and order the hero layers by DOM order plus position (hero photo absolute bottom layer, search bar relative above it; the only overlapping pair on the site) / stop and show the instructor for a kit allowlist change. Impact: FR-005 hero composition, FR-031 photo frames. | Clip without object-fit (chosen in chat) | answered |
| Q-19 | Revision 5 as approved used justify-self to centre the hero search bar in the hero cell; the kit's page-CSS allowlist (scripts/lib/page-plan.mjs layoutProperties) rejects justify-self, so the approved plan could not be generated. Correction in revision 6: the hero search section spans the whole hero cell as display:flex with justify-content and align-items center and position relative — the same centred overlay on top of the photo, using only allowed properties. No visual change, no student choice needed (kit rule). | Flex overlay in the hero cell (kit rule, revision 6) | answered |
| Q-20 | Revision 7 wiring. Q-01, Q-02 and Q-03 left hero typing, the header actions and the card interactions out because the reviewed parts could not carry them. Navigation revision 3 and Card revisions 5 to 9 added exactly those props, and on 2026-12-14 the student asked for them to be wired. Choices: wire all five / wire only some / leave the pages as they are. Impact: FR-004, FR-007 to FR-009, FR-011, FR-012, FR-016, FR-030, FR-040. | Wire all five (student instruction) | answered |
| Q-21 | The confirmation note's wording. `my-docs/inbox/Page2-Listing Detail.md` §4 says "Reservation requested — Wayan will confirm within 24 hours.", while the student's instruction of 2026-12-14 says "Reservation successful — Wayan will confirm within 24 hours." Choices: the instruction's wording / the document's wording. Impact: one line under the Reserve block on /listing. | Reservation successful — Wayan will confirm within 24 hours. (chosen in chat; the later instruction supersedes the inbox wording, and the difference is reported rather than merged silently) | answered |
| Q-22 | The signed-in guest. The inbox document says the name becomes April with the initial A; the student's instruction says the name becomes ABC and the avatar becomes a users-icon picture from my-assets. Choices: ABC with users-icon7, a picture neither page uses yet / ABC with another users-icon / April with the initial A. Impact: the account cluster of both headers. | ABC with users-icon7 (chosen in chat) | answered |
| Q-23 | Two /listing sentences said "in this prototype", and the student requires that no demo or prototype wording appears on screen. Choices: trim both to their factual half / replace them with new copy / leave them. Impact: the reviews note and the booking-conditions line. | Trim both, to "Showing 5 of 112 reviews." and "Free cancellation for 48 hours." (chosen in chat) | answered |
| Q-24 | The header Drop Down's own text. The kit Dropdown renders an optional visible label and a trigger showing the chosen item or a placeholder, and page CSS cannot hide a label. Choices: no label with the placeholder Menu / a visible label Menu plus a placeholder / no placeholder at all. Impact: what the header shows once the menu is open. | No label, placeholder Menu, items Help, More and Information Centre (chosen in chat). Choosing an item only puts its label in the trigger; no navigation or other action is invented | answered |
| Q-25 | stay-card-1's frame. Inside a clickable Tile it is 337px wide in a 303px column and shows a 1px frame, a raised background and a hover shadow, while the student requires all four cards to be pixel-identical frames with only card 1 clickable. Tile has no prop that removes them, a page may not pass className or style, and no Tile plan is possible: `component-plan.mjs` limits starter-spec to Text and Icon, reserves starter-fix for the instructor, and a figma plan needs a node Tile does not have in the student's file. Choices: Card revision 9's additive href, so the card itself is the link / keep the Tile and accept the frame / no wrapper and a separate Link item beside the card, which changes the grid and loses the card as the target. Impact: the first stay card's box and FR-011. | Card href, no Tile wrapper (chosen in chat; built as Card revision 9) | answered |
| Q-26 | Where the Drop Down sits. Page CSS may style only root, sections and image ids, and only with layout properties, so a part can never be positioned inside its own section. Choices: its own section, absolutely positioned at the header's right edge 81px down with position relative added to the root, so it hangs over the photo grid and nothing moves when it opens or closes / a second row inside the header section, which pushes the whole page down while open / a section in its own grid row, which leaves a permanent 64px gap while closed. Impact: the menu's position and whether the layout shifts. | Its own absolutely positioned section (AI interpretation from the kit's page-CSS allowlist, surfaced in the chat summary for the student at approval) | AI interpretation, surfaced at approval |
| Q-27 | aria-expanded on the hamburger. Navigation's reviewed scope records menuOpen as a prop, and `page-flow.mjs` rejects any scoped prop passed as a binding, so no page can drive aria-expanded. Choices: leave menuOpen unbound and record that the hamburger reports false while the menu shows / drop onMenuToggle so the hamburger is not a button at all and the menu cannot be opened. Impact: one ARIA attribute on /listing. | Leave menuOpen unbound and record the deviation; widening Navigation's reviewed scope to allow it would need another student review (AI interpretation from the kit's scope rule, surfaced in the chat summary for the student at approval) | AI interpretation, surfaced at approval |
| Q-28 | The accessible names of the new controls. Navigation and Card each default their own label props (avatarLabel Account, menuLabel Menu, heartLabel Save this stay), and the Reserve block is named by its visible Reserve text. Choices: keep the parts' defaults and bind nothing / bind a label per page. Impact: what a screen reader announces; no visual effect. | Keep the parts' defaults, so no label prop is bound anywhere on either page (AI interpretation, surfaced in the chat summary for the student at approval) | AI interpretation, surfaced at approval |
| Q-29 | The reviews this plan depends on. Card is stale, so its page use is blocked until the student reviews revisions 5 to 9, and Navigation's scope covers type main only, so Home's type expanded hero bar is outside what the review covered. Choices: the student runs pnpm ds:review Card and pnpm ds:review Navigation including an expanded example, then the pages are wired / the hero bar stays presentational and Home loses FR-007 to FR-009 again. Impact: whether ai:check-page can pass at all. | The student runs both reviews; this plan is written for the scope they were asked to record, and until both records exist ai:check-page reports BLOCKED_CATALOG (recorded, and reported to the student as a blocker rather than worked around) | answered |
| Q-30 | Revision 8 — the eleven `heartSaved` bindings. Card revision 10 removed the prop after both page checks blocked on it: `scripts/lib/catalog.mjs:328` gives every boolean prop finite options, `scripts/lib/review-stories.mjs:73` records finite props as review scope, and `scripts/lib/page-flow.mjs:35` rejects a scoped prop passed as a binding, so no page could ever drive `heartSaved`. Choices: A drop the eleven bindings and keep `onHeartToggle`, letting the part own the flag it now keeps, so the heart still fills and empties on a click and a reload still starts unsaved; B keep the bindings and leave both page checks permanently blocked; C stop and ask the instructor to change the kit rule. Impact: FR-012 and FR-040 stay met; what the page loses is the ability to read which stays are saved, which no documented copy needs. | A, chosen by the student, who also removed the two stale story props by hand and will run pnpm ds:review Card again before the page checks — Card's review record reads invalid while its scope names a prop that no longer exists, which is why the catalog now reports failed rather than stale | answered |
| Q-31 | Revision 9 — the Home card row's width, measured in Chromium at 1440x1024: the header section and `.ds-navigation--main` are 1120 (x 160 to 1280), the hero photo band is 1120, and the four stay cards span x 78 to 1362, a 1284 row overflowing the band by 82 on each side, with `stay-list` scrollWidth 1202 against clientWidth 1120. The report described the cards as narrower than a 1280 band; 1280 is the root's border-box, which already contains its 80 of `padding-inline`. Choices: A widen the band to the cards in page CSS alone, root max-width 1440 and padding-inline 78, keeping the cards Figma-exact at 303; B scale the cards to 302 and drop the root padding for a 1280 band; C scale the cards to 262 so 4x262 + 3x24 = 1120, the width the header and hero band already measure, leaving both untouched. Impact: FR-010 grid geometry, Q-13's 1120 content width, and Q-17's "keep 303px cards, widen the stay band". | C, chosen by the student, which supersedes Q-17 and needs Card revision 11's additive `width` prop | answered |
| Q-32 | Revision 9 — the review dimension tags, measured: in review-pair-1 and review-pair-2 each tag renders 548 wide by 20 high in the row above its review, and in review-pair-3, which holds only a tag and a review, the tag renders 548 by 113 beside the review instead of above it, because the section is a two-column grid with the default row flow and the default stretch alignment on both axes. Choices: A page CSS on the three sections — `justify-items: start` and `align-items: start` on all three, and a single column on review-pair-3; B an additive Tag plan revision pinning the bar's own size, which would still need the page CSS change for review-pair-3's placement; C leave it as it renders. Impact: FR-041's dimension tag, and the filters, which hide reviews. | A, chosen by the student. The Tag part is a compact inline-flex bar and is not the cause, so it is not touched; `grid-auto-flow` is left alone so hiding a review reflows exactly as it does today | answered |
| Q-33 | Revision 9 — Card's catalog hashes and the new prop's scope. Card revision 11 changed `Card.tsx` only, so `codeHash` moves to 526e44d7 and `cssHash` stays dac11829; a changed part is blocked until the student reviews it again. `width` is a number prop, so `catalog.mjs` gives it no finite options and `review-stories.mjs` never records it as scope — which is why a page may pass it, unlike revision 5's boolean `heartSaved`. Choices: A refresh codeHash, leave cssHash, and pass `width: 262` as a static prop on all twelve cards; B refresh both hashes. | A, from `pnpm ds:catalog Card`; the student re-reviews Card before the page checks are run (kit rule) | answered |

| Q-34 | Revision 10 — Card's catalog hashes after Card revision 12. That revision appended one CSS declaration and changed no TypeScript, so `cssHash` moves from dac11829 to 31ca0360 and `codeHash` stays at 526e44d7; a changed part is blocked until the student reviews it again, and one review now covers revisions 11 and 12 together. Choices: A refresh the one hash that moved and leave the other at its correct value, recording why; B rewrite both, which would present an unchanged value as though it had moved. Impact: none on layout, markup or copy — only the catalog block and the two digest lines. | A, from `pnpm ds:catalog Card`; the student reviews Card once more before the page checks are run (kit rule) | answered |

| Q-35 | Revision 11 — Card's `cssHash` after a comment fix. `pnpm ds:guard` reported one error, G10, at `src/components/Card/Card.css:463`: the comment Card revision 12 appended quoted the source's star colour as a literal `#222222`, and G10 scans component CSS for hard-coded colours without skipping comments. The comment was reworded; no selector, declaration or value changed and Card renders identically, confirmed by `pnpm ai:check Card` and `pnpm ai:verify Card` (10 stories, 10 plays) passing again and `pnpm ds:guard` returning to 0 errors with its 17 pre-existing warnings. The bytes moved, so `cssHash` moved from 31ca0360 to f2bdaa9a while `codeHash` stays 526e44d7, which invalidates the review the student had just completed. Choices: A refresh the hash here and ask the student to review Card once more; B restore the literal in the comment to keep the old hash, leaving a guard error in the tree; C leave the hash stale and let both page checks block indefinitely. Impact: none on layout, markup, copy or rendering — only the catalog block and the two digest lines. | A, as an AI interpretation forced by a guard error this AI introduced, surfaced here for the student to reject at approval | AI interpretation, surfaced at approval |

| Q-36 | Revision 12 — the review dimension tags were not paired with their own reviews, measured in Chromium at 1440x1024 before any change: in all five pairs the tag bottom sat 24px above the review top (the one full shared gutter) with the left edges aligned (delta 0) and every tag 20 high, and selecting any dimension filter put the surviving tag and review side by side in the same grid row (Cleanliness: tag x 160, review x 732, delta 572; Check-in the same), because the DOM order tag, tag, review, review in a two-column row-major grid puts a tag and its own review in different rows. Choices: A reorder each section's children to alternating pair order (tag-mei, review-mei, tag-daniel, review-daniel; tag-sofia, review-sofia, tag-aiko, review-aiko) and make each pair section a two-row column-flow grid — grid-template-columns repeat(2, minmax(0, 1fr)), grid-template-rows repeat(2, minmax(0, auto)), grid-auto-flow column, column-gap kept at calc(var(--spacing) * 6), row-gap calc(var(--spacing) * 1) — with review-pair-3 keeping its single column and the same row-gap treatment / B keep the row-major flow / C leave it as it renders. Impact: FR-041's tag placement and the dimension filters, which hide whole pairs. | A, student instruction of 2026-12-15 (the exact properties were given in the instruction); supersedes Q-32's "leave grid-auto-flow alone", which protected the old tag-tag-review-review DOM order this revision removes | answered |

| Q-37 | Revision 12 — /listing had no way back to Home. The Link part renders a real anchor and P05 forbids navigation code in a page file, so a Button with a location handler is not compliant and the Card part is not touched. Choices: A one new back-home section between the header and the photo grid holding the kit Link with href "/" and the label "← Back to stays" / B leave the page without a way back. Impact: one new section and a one-row shift on /listing; no part changes. Link catalog check (pnpm ds:catalog Link, 2026-12-15): Status approved_scope, Page use allowed within the reviewed scope; the planned use (variant default, size md, disabled false, external false, icon false, states default, href "/") matches the reviewed scope's first entry exactly, like the already-checked crumb-home, so a new page use is permitted; the Visual needs_review note (token values changed) does not block page use and is reported. | A, student instruction of 2026-12-15 (the exact label and placement were given in the instruction) | answered |

| Q-38 | Revision 12 — the small vertical gaps above and below the thin back-home row. The root grid's row-gap is a uniform 64px and CSS grid has no per-row gap; the page-CSS allowlist (scripts/lib/page-plan.mjs layoutProperties) admits margin-block on sections. Choices: A margin-block 0 calc(var(--spacing) * -14) on the header and margin-block calc(var(--spacing) * -14) 0 on the photo-grid, which yields exactly 8px above and below the link row for any header height (8px is the documented spacing scale's smallest step); the back-home row itself takes no margin / B leave the standard 64px gaps around the link row / C absolutely position the link like header-menu, which needs a fragile magic top value and leaves an empty 128px band. Impact: the density between /listing's header, the back link and the photo grid only. | A (AI interpretation from the kit's page-CSS allowlist and the student's "small vertical gaps above and below ... token multiples only", surfaced in the chat summary for the student at approval) | AI interpretation, surfaced at approval |

| Q-39 | Revision 15 — the Home header and hero band and the /listing header only reach the 1280px root cap, not the viewport edge. Measured in Chromium at a 1920x1080 window before any change: Home's root box spans x 320 to 1600 (1280 wide, centred), so revision 14's `margin-inline: calc(var(--spacing) * -20)` bleed on the header and hero-photo stops at 320 and 1600 and leaves 320px of white on each side; /listing's header, which has no bleed, spans the 1120 content band (x 400 to 1520). At 1440 the same root spans x 80 to 1360. Choices: A both roots take `max-width: none`, keeping `margin-inline: auto` and `padding-inline: calc(var(--spacing) * 20)`, so the container is fluid; Home's header and hero-photo keep revision 14's `-20` bleed, which now reaches the true viewport edge at any width, and /listing's header gains the same `-20` bleed while keeping its `margin-block: 0 calc(var(--spacing) * -14)` gaps; the twelve Home stay cards keep `width: 262` and the 24px gutters, and the stay-list section keeps the row at 1120 centred through `max-width: calc(var(--spacing) * 280)` and `margin-inline: auto` (280 x 4 = 1120, Q-31's band) / B keep the 1280 cap and accept the white bands / C full-bleed with viewport units, which the layout allowlist forbids. Impact: FR-005 hero band, FR-010 grid geometry, Q-13's content width and revision 14's trade-off, which this supersedes. | A, student instruction of 2026-12-15 (the exact properties, including the stay-list cap of 280, were given in the instruction); supersedes revision 14's accepted trade-off that outer page margin remains above 1280 | answered |

| Q-40 | Revision 15 — where the /listing Drop Down sits once the root is fluid. header-menu is absolutely positioned against the root, so its `right` is measured from the root's right edge, and that edge moves from the 1280 cap to the viewport. Measured before any change at 1920: the Drop Down's right edge is 1440 with `right: calc(var(--spacing) * 40)` (160) against a root ending at 1600, which is exactly the Navigation's own inner content right edge (the part spans 400 to 1520 and keeps its own 80 inner padding), while the hamburger icon's right edge is 1385 — 55 further left, because the avatar sits to the right of the hamburger. So the offset that keeps the menu on that same content edge once the root fills the viewport is the root's 80 inset alone. Choices: A `right: calc(var(--spacing) * 20)`, which puts the menu's right edge at 1840 at a 1920 window, equal to the fluid header's Navigation content right edge (viewport minus 80) / B leave `right: calc(var(--spacing) * 40)`, which leaves the menu 80 short of that edge on every screen / C align it to the hamburger icon instead, a change no document asks for. Impact: the Drop Down's horizontal position on /listing only; its `top: calc(var(--spacing) * 20.25)` is unaffected because no header height changes. | A, student instruction of 2026-12-15, which predicted the 80 inset; confirmed by the measurements above and re-measured after the change | answered |

| Q-41 | Revision 15 — which sections keep a fixed band once both roots are fluid. Only the Home stay-card row has a hard width dependency, because the twelve cards render at Card's own fixed `width: 262` and need 4 x 262 + 3 x 24 = 1120 exactly (Q-31); in a fluid band the 1fr columns would grow past 262 and the gutters would no longer be 24. Choices: A cap only stay-list at `max-width: calc(var(--spacing) * 280)` with `margin-inline: auto` and let every other section on both pages stay fluid inside the 80px padding / B also cap hero-copy, favourites, escape-offers, footer-options and the whole /listing content column at 1120, which keeps Q-13's 667px text column but was not asked for / C cap nothing, which lets the card row drift. Impact of A, recorded so the student can reject it: on Home the hero copy, the escape offers, the favourites, the footer tabs and options and both footer rows widen with the window, so hero-copy text lines grow past the documents' 45-to-75 character rule at wide widths; on /listing the photo grid, the review rows and the information row widen, and because the text column is that row's only 1fr column it becomes 827px at a 1440 window and 1307px at 1920 instead of Q-13's 667px, while the Reservation card keeps its own 373px. | A (AI interpretation: the student's revision 15 instruction names only the stay-card row for the 1120 treatment and says other sections may stay fluid inside the 80 padding, to be recorded for rejection; the two documented values this touches are Q-13's 667px column and my-docs/inbox/Page2-Listing Detail.md §5's line-length rule, surfaced in the chat summary for the student at approval) | AI interpretation, surfaced at approval |

| Q-42 | Revision 16 — the header over the hero photo. Navigation revision 4 added the reviewed `overlay` prop and the student signed it on 2026-12-15 with a scope entry carrying `type: main, overlay: true`, so a page may now pass it; the student's instruction of 2026-12-15 passes it on Home's header only (/listing's header keeps its white bar) and stacks the photo band with the header in one grid cell, photo underneath. Measured in Chromium before the change at 1440 and 1920: with the bar opaque, any overlap hid the photo's top 81px behind rgb(255, 255, 255); with `overlay` the bar paints rgba(0, 0, 0, 0), so the whole 380px band shows and the header floats on it. Mechanism, page CSS only: hero-photo and header both take grid-row 1; hero-photo drops `position: relative` and its image becomes a width-filling top-anchored block inside the unchanged overflow-hidden 380px band (Q-18's clipping pattern without absolute positioning), making the band a non-positioned in-flow grid item; the header takes `position: relative`, and a positioned z-index-auto grid item paints above non-positioned in-flow ones regardless of DOM order, so the photo is the bottom layer and the header floats above it while the DOM order — and with it the Tab and screen-reader order — stays exactly as revision 15 left it. Choices: A that mechanism / B move hero-photo before header in the markup and keep both positioned, which reorders the accessibility tree for no visual gain / C leave the header in its own row above the band. Impact: FR-005's hero composition and the header's clickability. | A, student instruction of 2026-12-15; the mechanism was verified by hit-testing and screenshots at 1440 and 1920 before approval, and Q-43 records the search-bar fix it needs | answered |

| Q-43 | Revision 16 — the hero search bar's box. hero-search shares grid row 1 and is positioned, so as a full-cell box it painted above the header and intercepted every pointer event in the cell: measured with the overlap emulated, the hit tests for the logo, the search pill and the avatar all returned section.page-Home__hero-search, which breaks the student's "fully visible and clickable" requirement. The layout allowlist admits `align-self`, and `align-self: center` shrinks the section box to its own content — measured 66px tall at y 157 to 223 inside the 380px cell, exactly where the bar renders today — so it no longer covers the header row while the bar stays centred on the photo; after it, the same three hit tests return the logo image, the pill label and the avatar button. Choices: A `align-self: center` on hero-search / B move the header last in the markup so it paints above hero-search, which would put the site navigation after the hero's four fields in Tab order / C keep the full-cell box and accept an unclickable header. Impact: the header's clickability and the search bar's rendered position, which does not move. | A (AI interpretation from the kit's page-CSS allowlist and the student's "fully visible and clickable" requirement, surfaced in the chat summary for the student at approval); verified by hit-testing at 1440 and 1920 | AI interpretation, surfaced at approval |

| Q-44 | Revision 17 — Home's header keeps the translucent white surface and loses the middle search pill. Student instruction of 2026-12-15: remove the search bar in the middle of the Main navigation on Home's header (the frame the Figma set calls "Drop down", node 2405:2514 inside Main bar 2405:2513), and do not strip the header's background — it should be translucent pure white. Navigation revision 5 implements both inside the part: `showSearch?: boolean` (default true) adds `ds-navigation--hide-search`, whose rule sets the Main branch's own direct-child pill span to `display: none`, and `surface?: "solid" | "translucent"` (default solid) adds `ds-navigation--surface-translucent`, whose `::before` paints the existing `var(--color-surface-raised)` at `opacity: 0.5` beneath the bar's content — the closest the kit can come to the source's `#FFFFFF80`, which the token layer cannot hold because the generator drops every alpha (docs/plans/tokens.md line 35); guard G10 accepts the form because the colour is a token and no literal appears. `overlay: true` stays, so the bar itself still paints no surface and no border line and the photo keeps showing through the haze. The student's review of 2026-12-15 recorded exactly one scope entry, `type: main, menuOpen: false, overlay: true, showSearch: false, surface: "translucent"` (reviewer April, evidence Storybook: MainNavigationTranslucentNoSearch), which is precisely what Home's header passes here; `page-flow.mjs` compares every finite prop of a use against the entry's value or default, so /listing's header (`overlay` left at its default false) and the hero bar (`type: "expanded"`) need their own entries. The student therefore re-runs `pnpm ds:review Navigation` and marks entries 1, 3, 4 and 5 (or answers the all-checked question with 1), so the record carries MainNavigation's all-defaults entry for /listing's header, ExpandedStaysNavigation's entry for the hero bar, and keeps the translucent entry for Home's header; the MainNavigationOverlay entry stays signed for the part's own revision-5 story set. The hero search bar is unaffected: it is the `type: "expanded"` Navigation, and `showSearch` is Main-only. Choices: A pass both static props as above / B keep revision 16's fully transparent bar with the pill, which the student rejected / C restore an opaque white bar, which would hide the photo's top 81px and contradicts the instruction. Impact: Home's header appearance and width of its content; /listing's header and every other section keep revision 16 exactly. | A, student instruction of 2026-12-15; the props are static, so no new state, binding or copy enters the page, and revision 16's stacking (Q-42) and hit-test fix (Q-43) are untouched | answered |

All questions are resolved, so `open_questions: 0`. Every row above records either a choice the student made in chat or a kit rule with its evidence. Revision 9 supersedes Q-17's card-width decision and Q-03's Tile wrapper, the latter already replaced in revision 7; revision 10 adds Q-34; revision 11 adds Q-35, and neither changes any layout, markup or copy; revision 12 adds Q-36 to Q-38, supersedes Q-32's grid-auto-flow clause and changes only /listing: its review pair sections, the new back-home row, the two neighbour margins that tighten its gaps, and the grid-row numbers below it; revision 15 adds Q-39 to Q-41, supersedes revision 14's accepted 1280 trade-off and changes layout only: both roots become fluid, the /listing header joins Home's full bleed, the Drop Down's right offset follows the moved root edge, and the Home stay-card row keeps its own 1120 band; revision 16 adds Q-42 and Q-43, refreshes Navigation's codeHash and cssHash to the revision-4 values the student's 2026-12-15 review now covers, and changes only Home: its header takes `overlay: true`, the header and the hero band share grid row 1 with the photo as the bottom paint layer, hero-search centres its own box, and every row below moves up one number, while /listing keeps revision 15 exactly and only its digest line moves; revision 17 adds Q-44, refreshes Navigation's hashes to the revision-5 values, and changes only Home's header props — it also takes `showSearch: false` and `surface: "translucent"` — with no layout, markup structure, binding or sentence of copy change anywhere, so /listing keeps revision 16 bytes and only its digest line moves.

## Revision 13

Mechanical hash refresh for the student-approved Review plan revision 3 (light drop shadow via the existing --shadow-md token, applied 2026-12-15): Review cssHash moves ed992534 to 1491009a per pnpm ds:catalog Review after the student signed pnpm ds:review Review (2 examples, approved). codeHash 07ecfd03 unchanged, no TypeScript changed. No section, item, prop, binding, layout declaration or sentence of copy changes; both page files keep exactly the markup and CSS revision 12 generated and only their digest lines move.

## Revision 14

Student report of 2026-12-15: on screen the Home header and the hero background photo show white bands on both sides instead of meeting the edge. Cause, measured: the root keeps max-width 1280 with padding-inline 80, so every section — header and hero included — is confined to the 1120 content band, while `my-docs/specs/plan.md` section 2 describes the hero band as "full width". The student chose the light option offered in chat: cancel the root inset for these two sections only, so each spans the full 1280 root box (x 80 to 1360 at a 1440 window) while the rest of the page and the 1120 card row stay exactly as revision 9 measured them. Mechanism, page CSS only: `margin-inline: calc(var(--spacing) * -20)` added to Home's header and hero-photo blocks — an allowlisted property at a negative token multiple, the same pattern revision 12's margin-block gaps use. The Navigation part fills its section and keeps its own 80 inner padding, so its content does not move; the hero image is absolutely positioned at width 100%, so it paints the wider band untouched; hero-copy and hero-search are separate sections and stay in the content band. /listing is not touched. No part changes, no signing needed. Outer page margin remains when the window is wider than 1280; the student accepted this trade against the full-bleed option, which the layout allowlist blocks because it forbids viewport units.

## Revision 15

Student instruction of 2026-12-15: the Home header and hero band and the /listing header must fill the full viewport width on every screen size, not just reach the 1280 cap, so revision 14's accepted trade-off is withdrawn. Measured in Chromium before any change, at a 1920x1080 window Home's root box spans x 320 to 1600 and its bled header and hero band stop there, leaving 320px of white on each side, while /listing's header, which revision 14 did not touch, spans the 1120 content band at x 400 to 1520; at 1440 the same root spans x 80 to 1360.

The cause is the root cap, not the bleed: `max-width: calc(var(--spacing) * 320)` fixes the container at 1280 and `margin-inline: auto` centres it, so a section's negative margin can only ever reach the root box. Both roots therefore take `max-width: none` — an allowlisted property with a unit-free value — and keep `margin-inline: auto` and `padding-inline: calc(var(--spacing) * 20)`. With a fluid root, revision 14's `margin-inline: calc(var(--spacing) * -20)` on Home's header and hero-photo now cancels the root padding at the true viewport edge, exactly as it cancelled it at the 1280 box before, and /listing's header gains the same declaration while keeping its revision 12 `margin-block: 0 calc(var(--spacing) * -14)` gap tightening. The Navigation part fills its section and keeps its own 80 inner padding, so no header content moves relative to its own band; the hero image is absolutely positioned at width 100%, so it paints the wider band untouched.

The Drop Down's anchor moves with the root, so its offset follows. header-menu is absolutely positioned against the root, and before this revision `right: calc(var(--spacing) * 40)` (160) put the menu's right edge at 1440 against a root ending at 1600, which is the Navigation's own inner content right edge (the part spans 400 to 1520 and keeps 80 of inner padding); the hamburger icon's right edge is 1385, 55 further left, because the avatar sits to its right. Once the root fills the viewport, keeping the menu on that same content edge needs the root's 80 inset alone, so `right` becomes `calc(var(--spacing) * 20)`; leaving it at 160 would put the menu 80 short of the header's content edge on every screen. `top: calc(var(--spacing) * 20.25)` is unchanged, because no header height changes.

The stay cards keep the pre-full-bleed row. The twelve Home cards still pass Card's additive `width: 262`, and the row stays 1120 wide and centred at any window width through `max-width: calc(var(--spacing) * 280)` and `margin-inline: auto` on the stay-list section (280 x 4 = 1120), so the four 262 columns and their 24 gutters measure exactly as revision 9 fixed them; without the cap the 1fr columns would grow past the cards' own width and the gutters would no longer be 24. This is the only section with a hard width dependency, so every other section on both pages stays fluid inside the 80px padding, which widens Home's hero copy, escape offers, favourites and footer rows and /listing's photo grid, review rows and information row; on /listing the text column is that row's only 1fr column, so it becomes 827px at a 1440 window and 1307px at 1920 instead of Q-13's 667px, while the Reservation card keeps its own 373px. Q-41 records that as an AI interpretation, together with the two documented values it touches — Q-13's 667px column and the line-length rule in `my-docs/inbox/Page2-Listing Detail.md` §5 — for the student to reject.

No part changes, no part CSS is overridden, no markup, binding or sentence of copy changes, no px literals and no viewport units: every length stays a spacing-token multiple. Both page CSS files are regenerated from this plan and both tsx digest lines move; neither page's markup changes, so both tsx bodies stay as revision 12 generated them.

## Revision 16

Student instruction of 2026-12-15, after signing Navigation revision 4 in their own terminal: pass `overlay: true` on Home's header, stack the hero background photo with the header so the photo sits underneath and the header floats above it, add `align-self: center` to hero-search, leave /listing's header white, and keep everything else as revision 15. The signed review record now carries the scope entry `type: main, overlay: true` (reviewer April, 2026-12-15, evidence includes MainNavigationOverlay), so `pnpm ds:catalog Navigation` reads approved_scope with page use permitted again, and this plan's catalog block moves Navigation's codeHash to b373b991 and cssHash to 1baa2652, the values that review covers.

The stacking uses the page-CSS allowlist only. hero-photo and header both take grid-row 1, so the 380px photo band and the 81px bar occupy one cell and the row is as tall as the band. hero-photo drops `position: relative` and its image becomes a plain width-filling, top-anchored block inside the unchanged `overflow: hidden` band — the same clipping pattern Q-18 approved, without absolute positioning — which makes the band a non-positioned in-flow grid item. The header takes `position: relative`; a positioned grid item with z-index auto paints above non-positioned in-flow ones no matter what the markup order is, so the photo is the bottom layer of the overlap and the header floats above it while the DOM order, and therefore the Tab and screen-reader order, stays exactly as revision 15 left it. The allowlist has no z-index, so paint order does the work: this is the same family of mechanism revision 5 used for the search bar over the photo, applied one row up. With Navigation's `overlay` prop the bar paints `background: transparent` and `border-color: transparent`, so the photo shows behind the logo, labels and buttons instead of being hidden by the bar's former opaque surface; the 1px border keeps its width, so the bar's 81px height and every measurement that depends on it are unchanged. /listing's header passes no `overlay`, so it keeps the white bar and its full bleed from revision 15.

One defect the naive overlap introduces is fixed in the same revision and recorded in Q-43: hero-search shares the cell and is positioned, so as a full-cell box it painted above the header and intercepted every pointer event in the cell — measured with the overlap emulated at 1440 and 1920, the hit tests for the logo, the pill and the avatar all returned the hero-search section. `align-self: center` shrinks that section to its own 66px box, centred in the cell exactly where the bar renders today, and the same three hit tests then return the logo image, the pill label and the avatar button. The bar's rendered position does not move.

Because the header row and the photo row merge, every Home section below moves up one grid row: hero-copy 2, stay-list 3, escape-toggle 4, escape-offers 5, favourites-heading 6, favourites 7, footer-heading 8, footer-tabs 9, footer-options 10, footer-help 11, footer-legal 12. The stay-list cap from revision 15 is untouched, so the twelve 262px cards and their 24px gutters still form a 1120px centred row; the page becomes 145px shorter than revision 15 because the separate header row and its 64px gap are gone, and unlike revision 15's opaque bar nothing is cropped — the full 380px band shows, with the header floating on its top 81px.

No part changes in this revision: Navigation revision 4 was approved, implemented, checked and signed before this plan was written. No part CSS is overridden, no sentence of copy changes, no px literals and no viewport units; every length stays a spacing-token multiple. HomePage.css and HomePage.tsx change (the layout block above and the one new static prop); ListingDetailPage.tsx and ListingDetailPage.css keep exactly the bytes revision 15 generated and only the digest line moves.

## Revision 17

Student instruction of 2026-12-15, after Navigation revision 5 was approved, implemented and signed: on Home's header, remove the middle search pill of the Main bar — the element the Figma set draws inside frame "Drop down" (node 2405:2514 inside the Main bar 2405:2513) — and keep a background rather than the revision-4 fully transparent bar, specifically a translucent pure white. Navigation revision 5 carries both inside the part: `showSearch: false` hides the Main branch's own pill span, `surface: "translucent"` paints the existing surface token at half opacity beneath the bar's content through a `::before` pseudo-element, which is the kit-legal way to reach the source's `#FFFFFF80` because the token generator drops every alpha value (`docs/plans/tokens.md` records this, and guard G10 forbids literals). `overlay: true` stays so the bar itself paints no opaque surface and no visible border line, the photo still shows through the haze, and the 81px geometry, the full-bleed band and revision 16's stacking and hit-test fixes are untouched. The hero search bar is a separate `type: "expanded"` Navigation and is not affected — `showSearch` is Main-only, and what the student calls the drop down inside the Main frame is the pill, not the expanded bar.

This plan refreshes Navigation's catalog block to revision 5's hashes — codeHash c57911bb, cssHash ed585285, as `pnpm ds:catalog Navigation` reports them after the student's signing — and passes the two new static props on Home's `main-nav` item, as recorded in Q-44. /listing's header keeps its defaults and its white opaque bar; no section, layout declaration, binding or sentence of copy changes on either page. HomePage.tsx changes (the two static props and the digest line), HomePage.css keeps revision 16's bytes and only its digest header moves, and ListingDetailPage.tsx and ListingDetailPage.css keep exactly the bytes revision 16 generated apart from the digest line. The review record must carry scope entries covering every page use (Home's translucent header, /listing's default header, and the expanded hero bar), which the student's re-run of `pnpm ds:review Navigation` provides; once `pnpm ds:catalog Navigation` lists those entries, the page checks can pass.
