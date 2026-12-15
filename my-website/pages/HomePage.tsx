// ds-page-plan: docs/plans/pages/AirbnbBoutiqueStays.md f8d2716137a19dbe6ecd14307f7f68b81efcd1bdb540bb0ed14c1728156d832a
import { useState } from "react";
import { Button } from "@/components/Button";
import { Callout } from "@/components/Callout";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import { Tabs } from "@/components/Tabs";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./HomePage.css";

export default function HomePage() {
  const [offersOpen, setOffersOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("popular");
  const logoImage = imageUrl("logo");
  const stayImage1 = imageUrl("detail-house-front");
  const stayImage2 = imageUrl("house-front");
  const stayImage3 = imageUrl("interior-lounge");
  const stayImage4 = imageUrl("modern-house");
  const stayImage5 = imageUrl("living-falt");
  const stayImage6 = imageUrl("interior-room");
  const stayImage7 = imageUrl("interior-falt");
  const stayImage8 = imageUrl("bedroom");
  const stayImage9 = imageUrl("house-exterior");
  const stayImage10 = imageUrl("house-yard");
  const stayImage11 = imageUrl("interior-sofa");
  const stayImage12 = imageUrl("house-large");
  const offersLabel = offersOpen ? "Hide escape offers" : "Today's escape offers";
  const toggleOffers = () => setOffersOpen((open) => !open);
  const offersHeading = offersOpen ? "Limited-time escape offers — book now" : "";
  const offersHidden = !offersOpen;
  const handleTabChange = (id: string) => setActiveTab(id);
  const popularHidden = activeTab !== "popular";
  const outdoorsHidden = activeTab !== "outdoors";
  const indoorsHidden = activeTab !== "indoors";
  const experiencesHidden = activeTab !== "experiences";
  const [signedIn, setSignedIn] = useState(false);
  const hostLabel = signedIn ? "ABC" : "Log in";
  const avatarImage = signedIn ? imageUrl("users-icon7") : undefined;
  const toggleSignedIn = () => setSignedIn((value) => !value);
  /* The bar reports its cells by position — destination, checkin, checkout,
     guests — so this list must keep the plan's Where, Check in, Check out, Who
     order. Nothing is stored, so a reload starts from these words again. */
  const searchFieldIds = ["destination", "checkin", "checkout", "guests"];
  const [searchFields, setSearchFields] = useState([
    { label: "Where", value: "Anywhere" },
    { label: "Check in", value: "Add dates" },
    { label: "Check out", value: "Add dates" },
    { label: "Who", value: "Add guests" },
  ]);
  const handleSearchChange = (field: string, value: string) => {
    const index = searchFieldIds.indexOf(field);
    if (index < 0) return;
    setSearchFields((previous) =>
      previous.map((cell, position) => (position === index ? { ...cell, value } : cell)),
    );
  };
  /* Passing onHeartToggle is what turns each heart into a real button, and the
     part keeps the saved flag itself (Card revision 10), so these only report
     the click: no copy on this page depends on which stays are saved, and a
     reload starts unsaved because nothing here is stored. */
  const reportHeartToggle = () => {};
  const toggleHeart2 = reportHeartToggle;
  const toggleHeart3 = reportHeartToggle;
  const toggleHeart4 = reportHeartToggle;
  const toggleHeart5 = reportHeartToggle;
  const toggleHeart6 = reportHeartToggle;
  const toggleHeart7 = reportHeartToggle;
  const toggleHeart8 = reportHeartToggle;
  const toggleHeart9 = reportHeartToggle;
  const toggleHeart10 = reportHeartToggle;
  const toggleHeart11 = reportHeartToggle;
  const toggleHeart12 = reportHeartToggle;
  return (<main className="page-Home"><section className="page-Home__header" data-section="header"><Navigation key="main-nav" type={"main"} overlay={true} showSearch={false} surface={"translucent"} logoAlt={"Airbnb"} anywhereLabel={"Anywhere"} anyWeekLabel={"Any week"} addGuestsLabel={"Add guests"} logoSrc={logoImage} hostLabel={hostLabel} avatarSrc={avatarImage} onAvatarClick={toggleSignedIn}></Navigation></section><section className="page-Home__hero-photo" data-section="hero-photo"><img key="hero-background" className="page-Home__hero-background" src={imageUrl("navigation-background")} alt={""} /></section><section className="page-Home__hero-copy" data-section="hero-copy"><Text key="hero-title" as={"h1"} variant={"title"}>{"Find your escape"}</Text><Text key="hero-sub" as={"p"} variant={"body"} tone={"secondary"}>{"Hand-picked villas and retreats in Bali, Kyoto, Santorini and beyond"}</Text></section><section className="page-Home__hero-search" data-section="hero-search"><Navigation key="expanded-nav" type={"expanded"} fields={searchFields} onSearchChange={handleSearchChange}></Navigation></section><section className="page-Home__stay-list" data-section="stay-list"><Card key="stay-card-1" type={"default"} href={"/listing"} width={262} title={"Palm Court Pool Villa"} metaLines={["Ubud, Bali","Dec 18–20"]} price={"$2,600 HKD"} priceUnit={"night"} rating={"4.96"} imageAlt={"Palm Court Pool Villa, Ubud, Bali"} imageSrc={stayImage1}></Card><Card key="stay-card-2" type={"default"} width={262} title={"Maple Garden Machiya"} metaLines={["Arashiyama, Kyoto","Dec 5–7"]} price={"$1,500 HKD"} priceUnit={"night"} rating={"4.88"} imageAlt={"Maple Garden Machiya, Arashiyama, Kyoto"} imageSrc={stayImage2} onHeartToggle={toggleHeart2}></Card><Card key="stay-card-3" type={"default"} width={262} title={"Cliffside White Villa"} metaLines={["Oia, Santorini","Nov 21–23"]} price={"$2,100 HKD"} priceUnit={"night"} rating={"4.91"} imageAlt={"Cliffside White Villa, Oia, Santorini"} imageSrc={stayImage3} onHeartToggle={toggleHeart3}></Card><Card key="stay-card-4" type={"default"} width={262} title={"Rainforest Canopy Cabin"} metaLines={["Chiang Mai","Dec 12–14"]} price={"$1,200 HKD"} priceUnit={"night"} rating={"4.79"} imageAlt={"Rainforest Canopy Cabin, Chiang Mai"} imageSrc={stayImage4} onHeartToggle={toggleHeart4}></Card><Card key="stay-card-5" type={"default"} width={262} title={"Oceanfront Stilt House"} metaLines={["Phuket","Nov 18–20"]} price={"$3,300 HKD"} priceUnit={"night"} rating={"4.94"} imageAlt={"Oceanfront Stilt House, Phuket"} imageSrc={stayImage5} onHeartToggle={toggleHeart5}></Card><Card key="stay-card-6" type={"default"} width={262} title={"Sunlit Garden Suite"} metaLines={["Canggu, Bali","Dec 1–3"]} price={"$1,700 HKD"} priceUnit={"night"} rating={"4.82"} imageAlt={"Sunlit Garden Suite, Canggu, Bali"} imageSrc={stayImage6} onHeartToggle={toggleHeart6}></Card><Card key="stay-card-7" type={"default"} width={262} title={"Marble Lagoon Villa"} metaLines={["Maldives","Dec 8–10"]} price={"$4,500 HKD"} priceUnit={"night"} rating={"4.99"} imageAlt={"Marble Lagoon Villa, Maldives"} imageSrc={stayImage7} onHeartToggle={toggleHeart7}></Card><Card key="stay-card-8" type={"default"} width={262} title={"Quiet Bamboo Studio"} metaLines={["Sidemen, Bali","Nov 25–27"]} price={"$980 HKD"} priceUnit={"night"} rating={"4.87"} imageAlt={"Quiet Bamboo Studio, Sidemen, Bali"} imageSrc={stayImage8} onHeartToggle={toggleHeart8}></Card><Card key="stay-card-9" type={"default"} width={262} title={"Coral Bay Bungalow"} metaLines={["Nusa Penida, Bali","Dec 15–17"]} price={"$1,350 HKD"} priceUnit={"night"} rating={"4.83"} imageAlt={"Coral Bay Bungalow, Nusa Penida, Bali"} imageSrc={stayImage9} onHeartToggle={toggleHeart9}></Card><Card key="stay-card-10" type={"default"} width={262} title={"Vineyard Stone House"} metaLines={["Tuscany, Italy","Jan 4–6"]} price={"$2,400 HKD"} priceUnit={"night"} rating={"4.90"} imageAlt={"Vineyard Stone House, Tuscany, Italy"} imageSrc={stayImage10} onHeartToggle={toggleHeart10}></Card><Card key="stay-card-11" type={"default"} width={262} title={"Alpine Lake Chalet"} metaLines={["Interlaken, Switzerland","Jan 11–13"]} price={"$2,800 HKD"} priceUnit={"night"} rating={"4.93"} imageAlt={"Alpine Lake Chalet, Interlaken, Switzerland"} imageSrc={stayImage11} onHeartToggle={toggleHeart11}></Card><Card key="stay-card-12" type={"default"} width={262} title={"Desert Dome Retreat"} metaLines={["Jaisalmer, India","Jan 18–20"]} price={"$860 HKD"} priceUnit={"night"} rating={"4.77"} imageAlt={"Desert Dome Retreat, Jaisalmer, India"} imageSrc={stayImage12} onHeartToggle={toggleHeart12}></Card></section><section className="page-Home__escape-toggle" data-section="escape-toggle"><Button key="escape-button" variant={"primary"} children={offersLabel} onClick={toggleOffers}></Button></section><section className="page-Home__escape-offers" data-section="escape-offers"><Text key="escape-heading" as={"h2"} variant={"title"} children={offersHeading}></Text><Card key="escape-card-a" type={"reservation"} title={"Palm Court Pool Villa · Ubud, Bali"} priceOriginal={"$2,900 HKD"} price={"$2,600 HKD"} priceUnit={"night"} rating={"4.96"} reviewCount={"112 reviews"} checkInLabel={"CHECK-IN"} checkIn={"Dec 18"} checkOutLabel={"CHECKOUT"} checkOut={"Dec 20"} guestsLabel={"GUESTS"} guests={"6 guests"} reserveLabel={"Reserve"} note={"You won't be charged yet"} lineItems={[{"label":"2 nights × $2,600","amount":"$5,200 HKD"},{"label":"Cleaning fee","amount":"$480 HKD"},{"label":"Service fee","amount":"$660 HKD"},{"label":"Dry-season discount","amount":"-$560 HKD","tone":"success"}]} totalLabel={"Total before taxes"} total={"$5,780 HKD"} hidden={offersHidden}></Card><Card key="escape-card-b" type={"reservation"} title={"Maple Garden Machiya · Arashiyama, Kyoto"} priceOriginal={"$1,700 HKD"} price={"$1,500 HKD"} priceUnit={"night"} rating={"4.88"} reviewCount={"86 reviews"} checkInLabel={"CHECK-IN"} checkIn={"Dec 5"} checkOutLabel={"CHECKOUT"} checkOut={"Dec 7"} guestsLabel={"GUESTS"} guests={"4 guests"} reserveLabel={"Reserve"} note={"You won't be charged yet"} lineItems={[{"label":"2 nights × $1,500","amount":"$3,000 HKD"},{"label":"Cleaning fee","amount":"$300 HKD"},{"label":"Service fee","amount":"$380 HKD"},{"label":"Early-bird discount","amount":"-$340 HKD","tone":"success"}]} totalLabel={"Total before taxes"} total={"$3,340 HKD"} hidden={offersHidden}></Card></section><section className="page-Home__favourites-heading" data-section="favourites-heading"><Text key="favourites-title" as={"h2"} variant={"title"}>{"Guest favourites this season"}</Text></section><section className="page-Home__favourites" data-section="favourites"><Callout key="favourite-poolside" type={"highlight"} lead={"Poolside escapes"} body={"Villas with a private pool rated 4.9 or higher."}></Callout><Callout key="favourite-jungle" type={"highlight"} lead={"Jungle retreats"} body={"Quiet hideaways under an hour from the airport."}></Callout></section><section className="page-Home__footer-heading" data-section="footer-heading"><Text key="footer-title" as={"h2"} variant={"title"}>{"Explore more destinations"}</Text></section><section className="page-Home__footer-tabs" data-section="footer-tabs"><Tabs key="destination-tabs" variant={"pill"} defaultTab={"popular"} items={[{"id":"popular","label":"Popular","content":""},{"id":"outdoors","label":"Outdoors","content":""},{"id":"indoors","label":"Indoors","content":""},{"id":"experiences","label":"Travel experiences","content":""}]} onTabChange={handleTabChange}></Tabs></section><section className="page-Home__footer-options" data-section="footer-options"><Link key="option-bali-villas" variant={"default"} hidden={popularHidden}>{"Bali villas"}</Link><Link key="option-kyoto-machiya" variant={"default"} hidden={popularHidden}>{"Kyoto machiya"}</Link><Link key="option-santorini-cliffside" variant={"default"} hidden={popularHidden}>{"Santorini cliffside stays"}</Link><Link key="option-maldives-lagoon" variant={"default"} hidden={popularHidden}>{"Maldives lagoon villas"}</Link><Link key="option-phuket-overwater" variant={"default"} hidden={outdoorsHidden}>{"Phuket overwater homes"}</Link><Link key="option-nusa-penida" variant={"default"} hidden={outdoorsHidden}>{"Nusa Penida bungalows"}</Link><Link key="option-interlaken-chalets" variant={"default"} hidden={outdoorsHidden}>{"Interlaken chalets"}</Link><Link key="option-jaisalmer-domes" variant={"default"} hidden={outdoorsHidden}>{"Jaisalmer desert domes"}</Link><Link key="option-tuscany-stone" variant={"default"} hidden={indoorsHidden}>{"Tuscany stone houses"}</Link><Link key="option-canggu-surf" variant={"default"} hidden={indoorsHidden}>{"Canggu surf stays"}</Link><Link key="option-chiang-mai-cabins" variant={"default"} hidden={indoorsHidden}>{"Chiang Mai cabins"}</Link><Link key="option-ubud-jungle" variant={"default"} hidden={indoorsHidden}>{"Ubud jungle retreats"}</Link><Link key="option-temple-tours" variant={"default"} hidden={experiencesHidden}>{"Temple sunrise tours"}</Link><Link key="option-rice-terrace" variant={"default"} hidden={experiencesHidden}>{"Rice-terrace trekking"}</Link><Link key="option-onsen-stays" variant={"default"} hidden={experiencesHidden}>{"Onsen stays"}</Link><Link key="option-food-tours" variant={"default"} hidden={experiencesHidden}>{"Food tours"}</Link></section><section className="page-Home__footer-help" data-section="footer-help"><Link key="help-center" variant={"default"}>{"Help Center"}</Link><Link key="help-aircover" variant={"default"}>{"AirCover"}</Link><Link key="help-accessibility" variant={"default"}>{"Accessibility"}</Link><Link key="help-cancelation" variant={"default"}>{"Cancelation options"}</Link></section><section className="page-Home__footer-legal" data-section="footer-legal"><Text key="legal-copyright" as={"span"} variant={"body-sm"} tone={"secondary"}>{"© 2026 Airbnb, Inc."}</Text><Link key="legal-privacy" variant={"default"}>{"Privacy"}</Link><Link key="legal-settings" variant={"default"}>{"Settings"}</Link><Link key="legal-terms" variant={"default"}>{"Terms"}</Link></section></main>);
}
