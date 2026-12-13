---
kind: page
site: AirbnbBoutiqueStays
revision: 4
status: review-required
source_kind: spec
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; my-website/figma/Home.png (saved from frame 2520:1263, blank; specs confirm 2674-2529, student kept the blank picture on 2026-12-13); my-website/figma/ListingDetail.png (saved from frame 2520:1264, blank; specs confirm 2675-3362, student kept the blank picture on 2026-12-13)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Two pages, Home (/) and ListingDetail (/listing), assembled only from catalog parts and the student's documented copy. Every behavior the kit's reviewed part APIs cannot carry was settled in chat (Q-01…Q-14) and is listed below as left out or re-parted; nothing is invented.

Read `my-docs/specs/plan.md` (Website part) and `my-docs/specs/spec.md`. The saved Figma screen pictures (`my-website/figma/Home.png`, `my-website/figma/ListingDetail.png`) rendered blank, so all sizes and copy come from the documents and the chat answers, not from the pictures.

```page-spec
{
  "title": "Airbnb — Boutique vacation stays",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "5c17b778507901fc7a2428d9452e0b8bfb0ea98041b3a22323116d1b77117a9a",
      "cssHash": "a2baebae230eed611e2a4097efb2dd24e61ed7ad8b1abfe094f1fe60859d253a",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Card": {
      "codeHash": "135a0ccc1e6f8b2358ca3a936c684fac69d67aeab94e89100cbe07f2f173f6e9",
      "cssHash": "3e2d6a333d6c7adb20a539509b7b7e225dcb0ff8596d4030b101d5c6492d6b83",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Callout": {
      "codeHash": "7112c83b9f6f909d15d9e15b6bd72af4585bbcba641ffa5519fb185b1a7324de",
      "cssHash": "630082fb3d2ea15afa8ecdc2d070ecd0694d86bd21b7668c336d995ff55ab258",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Tabs": {
      "codeHash": "12b3c9f112273a17aa85c73ae36290cbec008193c4d8fbc2880fcd29a3b4745c",
      "cssHash": "3de3b06944eace51365e395caf00e2ddbfc956a706603747bb9f464c84472f2a",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Link": {
      "codeHash": "760188aa7a1d190b9edf279f03a69ce7c6966fd5b34e02ae6baea76463f0c327",
      "cssHash": "bc9051bd03946c8e79bbd81ec07e9d1eef582b2b25c2c4f4eb28c9745ce9e0e9",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Button": {
      "codeHash": "fcddf65197e8c4ca9461942691ae4b4c2c9e99d176f8b34d5000a0153210d5c0",
      "cssHash": "4229e968ad238c05bcb713b7986f509e494cdf988019cafc7cdfaea530cb15bb",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Icon": {
      "codeHash": "b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525",
      "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Review": {
      "codeHash": "07ecfd0365862fd5f9990b441dadff2ed30268ad3ff6f582861e14b5a5ae3361",
      "cssHash": "ed9925347e86776e9a658759e1cd92302e0a12a16956143d7b60c85ebfd20a7e",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Tile": {
      "codeHash": "e24b336b4990f4656b9fedfa1383c65fbcc844a9fb4b6c9576c814876150ec51",
      "cssHash": "8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Modal": {
      "codeHash": "ed4690ac9e1773c3a8855177a1deae76d152dfa26afe2aa90bd26d881496d72d",
      "cssHash": "163f3645a1594ce790877aaa6ab7e58de946f499112b72148f06499f8799b15a",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "44fc55e20bf39dffabc4b973ac0a6440fb81679ddb3a4854072b9368696d7c23"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Airbnb — Boutique vacation stays",
      "evidence": "my-docs/specs/plan.md Home sections and stay/escape/footer data; my-docs/specs/spec.md Stories 1-8 and FR-001..FR-026; chat answers 2026-12-13 (Q-01..Q-14); Figma frame 2520:1263 saved as my-website/figma/Home.png (the saved picture rendered blank, so sizes come from the documents).",
      "responsive": "Desktop only, chosen in chat (Q-11): one 1440x1024 Figma frame, content centered at 1120px inside 80px page margins, 4 stay cards per row; no media entries because the documents define no smaller breakpoint.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "main-nav",
              "component": "Navigation",
              "props": { "type": "main", "logoAlt": "Airbnb", "anywhereLabel": "Anywhere", "anyWeekLabel": "Any week", "addGuestsLabel": "Add guests", "hostLabel": "Log in" },
              "bindings": { "logoSrc": { "name": "logoImage", "purpose": "The header logo picture logo.png from my-assets/images" } },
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
              "props": { "type": "expanded", "fields": [ { "label": "Where", "value": "Anywhere" }, { "label": "Check in", "value": "Add dates" }, { "label": "Check out", "value": "Add dates" }, { "label": "Who", "value": "Add guests" } ] },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stay-list",
          "items": [
            {
              "id": "stay-link-1",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/listing" },
              "children": [
                {
                  "id": "stay-card-1",
                  "component": "Card",
                  "props": { "type": "default", "title": "Palm Court Pool Villa", "metaLines": ["Ubud, Bali", "Dec 18–20"], "price": "$2,600 HKD", "priceUnit": "night", "rating": "4.96", "imageAlt": "Palm Court Pool Villa, Ubud, Bali" },
                  "bindings": { "imageSrc": { "name": "stayImage1", "purpose": "Picture of stay 1, detail-house-front.png" } },
                  "states": ["default"]
                }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-card-2",
              "component": "Card",
              "props": { "type": "default", "title": "Maple Garden Machiya", "metaLines": ["Arashiyama, Kyoto", "Dec 5–7"], "price": "$1,500 HKD", "priceUnit": "night", "rating": "4.88", "imageAlt": "Maple Garden Machiya, Arashiyama, Kyoto" },
              "bindings": { "imageSrc": { "name": "stayImage2", "purpose": "Picture of stay 2, house-front.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-3",
              "component": "Card",
              "props": { "type": "default", "title": "Cliffside White Villa", "metaLines": ["Oia, Santorini", "Nov 21–23"], "price": "$2,100 HKD", "priceUnit": "night", "rating": "4.91", "imageAlt": "Cliffside White Villa, Oia, Santorini" },
              "bindings": { "imageSrc": { "name": "stayImage3", "purpose": "Picture of stay 3, interior-lounge.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-4",
              "component": "Card",
              "props": { "type": "default", "title": "Rainforest Canopy Cabin", "metaLines": ["Chiang Mai", "Dec 12–14"], "price": "$1,200 HKD", "priceUnit": "night", "rating": "4.79", "imageAlt": "Rainforest Canopy Cabin, Chiang Mai" },
              "bindings": { "imageSrc": { "name": "stayImage4", "purpose": "Picture of stay 4, modern-house.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-5",
              "component": "Card",
              "props": { "type": "default", "title": "Oceanfront Stilt House", "metaLines": ["Phuket", "Nov 18–20"], "price": "$3,300 HKD", "priceUnit": "night", "rating": "4.94", "imageAlt": "Oceanfront Stilt House, Phuket" },
              "bindings": { "imageSrc": { "name": "stayImage5", "purpose": "Picture of stay 5, living-falt.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-6",
              "component": "Card",
              "props": { "type": "default", "title": "Sunlit Garden Suite", "metaLines": ["Canggu, Bali", "Dec 1–3"], "price": "$1,700 HKD", "priceUnit": "night", "rating": "4.82", "imageAlt": "Sunlit Garden Suite, Canggu, Bali" },
              "bindings": { "imageSrc": { "name": "stayImage6", "purpose": "Picture of stay 6, interior-room.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-7",
              "component": "Card",
              "props": { "type": "default", "title": "Marble Lagoon Villa", "metaLines": ["Maldives", "Dec 8–10"], "price": "$4,500 HKD", "priceUnit": "night", "rating": "4.99", "imageAlt": "Marble Lagoon Villa, Maldives" },
              "bindings": { "imageSrc": { "name": "stayImage7", "purpose": "Picture of stay 7, interior-falt.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-8",
              "component": "Card",
              "props": { "type": "default", "title": "Quiet Bamboo Studio", "metaLines": ["Sidemen, Bali", "Nov 25–27"], "price": "$980 HKD", "priceUnit": "night", "rating": "4.87", "imageAlt": "Quiet Bamboo Studio, Sidemen, Bali" },
              "bindings": { "imageSrc": { "name": "stayImage8", "purpose": "Picture of stay 8, bedroom.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-9",
              "component": "Card",
              "props": { "type": "default", "title": "Coral Bay Bungalow", "metaLines": ["Nusa Penida, Bali", "Dec 15–17"], "price": "$1,350 HKD", "priceUnit": "night", "rating": "4.83", "imageAlt": "Coral Bay Bungalow, Nusa Penida, Bali" },
              "bindings": { "imageSrc": { "name": "stayImage9", "purpose": "Picture of stay 9, house-exterior.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-10",
              "component": "Card",
              "props": { "type": "default", "title": "Vineyard Stone House", "metaLines": ["Tuscany, Italy", "Jan 4–6"], "price": "$2,400 HKD", "priceUnit": "night", "rating": "4.90", "imageAlt": "Vineyard Stone House, Tuscany, Italy" },
              "bindings": { "imageSrc": { "name": "stayImage10", "purpose": "Picture of stay 10, house-yard.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-11",
              "component": "Card",
              "props": { "type": "default", "title": "Alpine Lake Chalet", "metaLines": ["Interlaken, Switzerland", "Jan 11–13"], "price": "$2,800 HKD", "priceUnit": "night", "rating": "4.93", "imageAlt": "Alpine Lake Chalet, Interlaken, Switzerland" },
              "bindings": { "imageSrc": { "name": "stayImage11", "purpose": "Picture of stay 11, interior-sofa.jpg" } },
              "states": ["default"]
            },
            {
              "id": "stay-card-12",
              "component": "Card",
              "props": { "type": "default", "title": "Desert Dome Retreat", "metaLines": ["Jaisalmer, India", "Jan 18–20"], "price": "$860 HKD", "priceUnit": "night", "rating": "4.77", "imageAlt": "Desert Dome Retreat, Jaisalmer, India" },
              "bindings": { "imageSrc": { "name": "stayImage12", "purpose": "Picture of stay 12, house-large.jpg" } },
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
          "max-width": "calc(var(--spacing) * 320)",
          "margin-inline": "auto",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "hero-photo": { "overflow": "hidden" },
        "hero-background": { "width": "100%", "height": "auto" },
        "hero-search": { "display": "flex", "justify-content": "center" },
        "stay-list": { "display": "grid", "grid-template-columns": "repeat(4, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)" },
        "escape-toggle": { "display": "flex", "justify-content": "center" },
        "escape-offers": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)", "justify-items": "center" },
        "favourites": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)" },
        "footer-options": { "display": "grid", "grid-template-columns": "repeat(4, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)" },
        "footer-help": { "display": "flex", "gap": "calc(var(--spacing) * 6)" },
        "footer-legal": { "display": "flex", "gap": "calc(var(--spacing) * 6)", "align-items": "center" }
      },
      "media": []
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Palm Court Pool Villa · Airbnb",
      "evidence": "my-docs/specs/plan.md ListingDetail sections, reservation/review/things-to-know data; my-docs/specs/spec.md Stories 9-14 and FR-027..FR-051; chat answers 2026-12-13 (Q-01..Q-14); Figma frame 2520:1264 saved as my-website/figma/ListingDetail.png (the saved picture rendered blank, so sizes come from the documents).",
      "responsive": "Desktop only, chosen in chat (Q-11): one 1440x1024 Figma frame, content centered at 1120px inside 80px page margins; the information row keeps the 80px gap and the Reservation card's own 373px width, so the text column takes the remaining 667px (Q-13); no media entries because the documents define no smaller breakpoint.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "main-nav",
              "component": "Navigation",
              "props": { "type": "main", "logoAlt": "Airbnb", "anywhereLabel": "Anywhere", "anyWeekLabel": "Any week", "addGuestsLabel": "Add guests", "hostLabel": "Log in" },
              "bindings": { "logoSrc": { "name": "logoImage", "purpose": "The header logo picture logo.png from my-assets/images" } },
              "states": ["default"]
            }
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
              "props": { "type": "reservation", "priceOriginal": "$2,900 HKD", "price": "$2,600 HKD", "priceUnit": "night", "rating": "4.96", "reviewCount": "112 reviews", "checkInLabel": "CHECK-IN", "checkIn": "Dec 18", "checkOutLabel": "CHECKOUT", "checkOut": "Dec 20", "guestsLabel": "GUESTS", "guests": "6 guests", "reserveLabel": "Reserve", "note": "You won't be charged yet", "lineItems": [ { "label": "2 nights × $2,600", "amount": "$5,200 HKD" }, { "label": "Cleaning fee", "amount": "$480 HKD" }, { "label": "Service fee", "amount": "$660 HKD" }, { "label": "Dry-season discount", "amount": "-$560 HKD", "tone": "success" } ], "totalLabel": "Total before taxes", "total": "$5,780 HKD" },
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
            { "id": "tag-daniel", "component": "Tag", "props": { "tone": "neutral", "size": "sm" }, "bindings": { "hidden": { "name": "review2Hidden", "purpose": "True when no selected dimension matches Daniel's review" } }, "children": ["Check-in"], "states": ["default"] },
            {
              "id": "review-mei",
              "component": "Review",
              "props": { "type": "review", "name": "Mei", "date": "November 2026", "rating": "5", "body": "The pool courtyard is exactly like the photos — we spent the whole sunset on the deck. Kitchen is properly equipped for cooking for a group.", "avatarAlt": "Mei" },
              "bindings": { "avatarSrc": { "name": "reviewAvatar1", "purpose": "Mei's avatar picture users-icon1.png" }, "hidden": { "name": "review1Hidden", "purpose": "True when no selected dimension matches Mei's review" } },
              "states": ["default"]
            },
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
            { "id": "tag-aiko", "component": "Tag", "props": { "tone": "neutral", "size": "sm" }, "bindings": { "hidden": { "name": "review4Hidden", "purpose": "True when no selected dimension matches Aiko's review" } }, "children": ["Value"], "states": ["default"] },
            {
              "id": "review-sofia",
              "component": "Review",
              "props": { "type": "review", "name": "Sofia", "date": "October 2026", "rating": "4", "body": "Lovely escape, only downside is you really need a scooter or car — the nearest café is a 10-minute drive.", "avatarAlt": "Sofia" },
              "bindings": { "avatarSrc": { "name": "reviewAvatar3", "purpose": "Sofia's avatar picture users-icon3.png" }, "hidden": { "name": "review3Hidden", "purpose": "True when no selected dimension matches Sofia's review" } },
              "states": ["default"]
            },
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
              "bindings": { "onClick": { "name": "showAllReviewsMessage", "purpose": "Shows the prototype note under the button" } },
              "children": ["Show all 112 reviews"],
              "states": ["default"]
            },
            {
              "id": "reviews-message",
              "component": "Text",
              "props": { "as": "p", "variant": "body-sm", "tone": "secondary" },
              "bindings": { "children": { "name": "reviewsMessage", "purpose": "Showing 5 of 112 reviews in this prototype. after Show all 112 reviews is clicked, and empty before it" } },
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
            { "id": "know-booking-body", "component": "Text", "props": { "as": "p", "variant": "body" }, "children": ["Free cancellation for 48 hours. Payments are simulated in this prototype."], "states": ["default"] },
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
          "display": "grid",
          "grid-template-columns": "minmax(0, 1fr) calc(var(--spacing) * 93.25)",
          "column-gap": "calc(var(--spacing) * 20)",
          "row-gap": "calc(var(--spacing) * 16)",
          "max-width": "calc(var(--spacing) * 320)",
          "margin-inline": "auto",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "header": { "grid-row": "1", "grid-column": "1 / -1" },
        "photo-grid": { "display": "grid", "grid-template-columns": "repeat(6, minmax(0, 1fr))", "grid-template-rows": "repeat(2, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 2)", "grid-row": "2", "grid-column": "1 / -1" },
        "photo-main": { "grid-column": "1 / 5", "grid-row": "1 / 3", "width": "100%", "height": "100%" },
        "photo-living": { "grid-column": "5", "grid-row": "1", "width": "100%", "height": "100%" },
        "photo-bedroom": { "grid-column": "6", "grid-row": "1", "width": "100%", "height": "100%" },
        "photo-kitchen": { "grid-column": "5", "grid-row": "2", "width": "100%", "height": "100%" },
        "photo-bath": { "grid-column": "6", "grid-row": "2", "width": "100%", "height": "100%" },
        "show-all-photos": { "display": "flex", "justify-content": "flex-end", "grid-row": "3", "grid-column": "1 / -1" },
        "info-left": { "display": "grid", "grid-template-columns": "minmax(0, 1fr)", "row-gap": "calc(var(--spacing) * 3)", "grid-row": "4", "grid-column": "1" },
        "info-host": { "display": "flex", "gap": "calc(var(--spacing) * 3)", "align-items": "center", "grid-row": "5", "grid-column": "1" },
        "info-right": { "position": "sticky", "top": "calc(var(--spacing) * 6)", "align-self": "start", "grid-row": "6", "grid-column": "2" },
        "reviews-heading": { "grid-row": "7", "grid-column": "1 / -1" },
        "reviews-scale": { "grid-row": "8", "grid-column": "1" },
        "reviews-filters": { "display": "flex", "flex-wrap": "wrap", "gap": "calc(var(--spacing) * 2)", "align-content": "flex-start", "grid-row": "8", "grid-column": "2" },
        "review-pair-1": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)", "grid-row": "9", "grid-column": "1 / -1" },
        "review-pair-2": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)", "grid-row": "10", "grid-column": "1 / -1" },
        "review-pair-3": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "gap": "calc(var(--spacing) * 6)", "grid-row": "11", "grid-column": "1 / -1" },
        "reviews-more": { "display": "grid", "grid-template-columns": "minmax(0, 1fr)", "row-gap": "calc(var(--spacing) * 2)", "justify-items": "start", "grid-row": "12", "grid-column": "1 / -1" },
        "things-to-know": { "display": "grid", "grid-template-columns": "minmax(0, 1fr)", "row-gap": "calc(var(--spacing) * 2)", "grid-row": "13", "grid-column": "1 / -1" },
        "footer-breadcrumb": { "display": "flex", "gap": "calc(var(--spacing) * 2)", "align-items": "center", "grid-row": "14", "grid-column": "1 / -1" },
        "footer-help": { "display": "flex", "gap": "calc(var(--spacing) * 6)", "grid-row": "15", "grid-column": "1 / -1" },
        "footer-legal": { "display": "flex", "gap": "calc(var(--spacing) * 6)", "align-items": "center", "grid-row": "16", "grid-column": "1 / -1" },
        "photo-overlay": { "grid-row": "17", "grid-column": "1 / -1" }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | plan.md Home + ListingDetail section tables, stay/escape/review/things-to-know data, footer tab options; spec.md FR-001..FR-051; every picture name checked against my-assets/images (12 stay photos, 5 detail photos, 6 avatars, logo, navigation-background) | The escape offer review count uses Card's own reviewCount slot (no separate Link; the documents give it no action). Review dimension Tags sit above their review inside each pair grid, because Review has no tag slot and page CSS cannot place parts. | Nav words given in chat: pill Anywhere / Any week / Add guests; hero values Anywhere / Add dates / Add dates / Add guests |
| Parts, public props, eligible scope and versions | Catalog of 2026-12-13: Navigation, Card, Callout, Tabs, Link, Button approved_scope with the reviewed prop/state combinations used here; Icon, Text, Tile, Modal, IconButton, Tag, Review starter or approved_scope | Show/hide is carried by the native hidden attribute bound to page state on the parts that accept native attributes (Card, Link, Review, Tag, Tile), because sections cannot be conditional in the generator. Text has no native attributes, so its six show/hide items (the escape offers heading, the prototype note and the four expandable lines) take their words from a children data slot: the exact text, or empty while hidden. Sleeping options and review filters use Tile selectable (it has selected + onSelectedChange); Button has no selected prop. | Q-03 Tile link on first card; Q-04 Tile selectable; Q-08 Tag beside the row; Q-09 Modal + IconButton for the photo overlay; Q-15 drops the floating window |
| Routes, events, and real/demo outcomes | / and /listing from plan.md; every documented action mapped to a binding in the page-spec; all outcomes are demo text from the documents | "See all reviews", "Message host" and the two "See more" toggles are Buttons (actions), following the Q-07 answer; Links keep only real navigation (/, Google Maps). Reserve clicks, heart toggle, avatar login, hero typing and the header Drop Down are left out per Q-01..Q-03. The three scroll behaviors (See all reviews scrolling, and the floating window's show / scroll-up / close) are left out per Q-15 because the kit's page check forbids direct DOM access; "See all reviews" stays as a Button that only shows its label. | Q-01 Figma bar, no typing; Q-02 header shows only; Q-07 kit Buttons |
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
