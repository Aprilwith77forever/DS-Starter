// ds-page-plan: docs/plans/pages/AirbnbBoutiqueStays.md 9613055653960e7ba0a127ce53fe3e1d1d724abc951b76da02a5a5907d4a5db0
import { useState } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Dropdown } from "@/components/Dropdown";
import { Icon } from "@/components/Icon";
import { IconButton } from "@/components/IconButton";
import { Link } from "@/components/Link";
import { Modal } from "@/components/Modal";
import { Navigation } from "@/components/Navigation";
import { Review } from "@/components/Review";
import { Tag } from "@/components/Tag";
import { Text } from "@/components/Text";
import { Tile } from "@/components/Tile";
import { imageUrl } from "@/assets/images";
import "./ListingDetailPage.css";

export default function ListingDetailPage() {
  const logoImage = imageUrl("logo");
  const [signedIn, setSignedIn] = useState(false);
  const hostLabel = signedIn ? "ABC" : "Log in";
  const avatarImage = signedIn ? imageUrl("users-icon7") : undefined;
  const toggleSignedIn = () => setSignedIn((value) => !value);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((open) => !open);
  const menuHidden = !menuOpen;
  const [reserved, setReserved] = useState(false);
  const reservationNote = reserved
    ? "Reservation successful — Wayan will confirm within 24 hours."
    : "You won't be charged yet";
  const reserveStay = () => setReserved(true);
  const [photosOpen, setPhotosOpen] = useState(false);
  const openPhotos = () => setPhotosOpen(true);
  const closePhotos = () => setPhotosOpen(false);
  const [sleepSelected, setSleepSelected] = useState(0);
  const sleep1Selected = sleepSelected === 1;
  const selectSleep1 = () => setSleepSelected(sleepSelected === 1 ? 0 : 1);
  const sleep2Selected = sleepSelected === 2;
  const selectSleep2 = () => setSleepSelected(sleepSelected === 2 ? 0 : 2);
  const sleep3Selected = sleepSelected === 3;
  const selectSleep3 = () => setSleepSelected(sleepSelected === 3 ? 0 : 3);
  const sleep4Selected = sleepSelected === 4;
  const selectSleep4 = () => setSleepSelected(sleepSelected === 4 ? 0 : 4);
  const [messageSent, setMessageSent] = useState(false);
  const messageHostLabel = messageSent
    ? "Message sent — Wayan usually replies within an hour."
    : "Message host";
  const messageHost = () => setMessageSent(true);
  const [dims, setDims] = useState({
    cleanliness: false,
    accuracy: false,
    checkin: false,
    communication: false,
    location: false,
    value: false,
  });
  const anyDim =
    dims.cleanliness || dims.accuracy || dims.checkin || dims.communication || dims.location || dims.value;
  const dimCleanlinessSelected = dims.cleanliness;
  const toggleDimCleanliness = () => setDims((d) => ({ ...d, cleanliness: !d.cleanliness }));
  const dimAccuracySelected = dims.accuracy;
  const toggleDimAccuracy = () => setDims((d) => ({ ...d, accuracy: !d.accuracy }));
  const dimCheckinSelected = dims.checkin;
  const toggleDimCheckin = () => setDims((d) => ({ ...d, checkin: !d.checkin }));
  const dimCommunicationSelected = dims.communication;
  const toggleDimCommunication = () => setDims((d) => ({ ...d, communication: !d.communication }));
  const dimLocationSelected = dims.location;
  const toggleDimLocation = () => setDims((d) => ({ ...d, location: !d.location }));
  const dimValueSelected = dims.value;
  const toggleDimValue = () => setDims((d) => ({ ...d, value: !d.value }));
  const review1Hidden = anyDim && !dims.cleanliness;
  const review2Hidden = anyDim && !dims.checkin;
  const review3Hidden = anyDim && !dims.location;
  const review4Hidden = anyDim && !dims.value;
  const review5Hidden = anyDim && !dims.communication;
  const reviewAvatar1 = imageUrl("users-icon1");
  const reviewAvatar2 = imageUrl("users-icon2");
  const reviewAvatar3 = imageUrl("users-icon3");
  const reviewAvatar4 = imageUrl("users-icon5");
  const reviewAvatar5 = imageUrl("users-icon6");
  const [reviewsShown, setReviewsShown] = useState(false);
  const showAllReviewsMessage = () => setReviewsShown(true);
  const reviewsMessage = reviewsShown ? "Showing 5 of 112 reviews." : "";
  const [bookingOpen, setBookingOpen] = useState(false);
  const bookingToggleLabel = bookingOpen ? "See less" : "See more";
  const toggleBooking = () => setBookingOpen((v) => !v);
  const bookingExtra1 = bookingOpen
    ? "A refundable security deposit of $800 HKD is required, returned within 7 days after checkout."
    : "";
  const bookingExtra2 = bookingOpen ? "Main guests must be 18 or older; children are welcome." : "";
  const [rulesOpen, setRulesOpen] = useState(false);
  const rulesToggleLabel = rulesOpen ? "See less" : "See more";
  const toggleRules = () => setRulesOpen((v) => !v);
  const rulesExtra1 = rulesOpen ? "Quiet hours are 10:00 pm to 8:00 am." : "";
  const rulesExtra2 = rulesOpen ? "Extra guests are not allowed without asking the host first." : "";
  return (<main className="page-ListingDetail"><section className="page-ListingDetail__header" data-section="header"><Navigation key="main-nav" type={"main"} logoAlt={"Airbnb"} anywhereLabel={"Anywhere"} anyWeekLabel={"Any week"} addGuestsLabel={"Add guests"} logoSrc={logoImage} hostLabel={hostLabel} avatarSrc={avatarImage} onAvatarClick={toggleSignedIn} onMenuToggle={toggleMenu}></Navigation></section><section className="page-ListingDetail__header-menu" data-section="header-menu"><Dropdown key="header-dropdown" placeholder={"Menu"} items={[{"value":"help","label":"Help"},{"value":"more","label":"More"},{"value":"information-centre","label":"Information Centre"}]} hidden={menuHidden}></Dropdown></section><section className="page-ListingDetail__back-home" data-section="back-home"><Link key="back-home-link" variant={"default"} href={"/"}>{"← Back to stays"}</Link></section><section className="page-ListingDetail__photo-grid" data-section="photo-grid"><img key="photo-main" className="page-ListingDetail__photo-main" src={imageUrl("detail-house-front")} alt={"Palm Court Pool Villa front and pool courtyard"} /><img key="photo-living" className="page-ListingDetail__photo-living" src={imageUrl("detail-living-room")} alt={"Palm Court Pool Villa living room"} /><img key="photo-bedroom" className="page-ListingDetail__photo-bedroom" src={imageUrl("detail-bedroom")} alt={"Palm Court Pool Villa bedroom"} /><img key="photo-kitchen" className="page-ListingDetail__photo-kitchen" src={imageUrl("detail-kitchen")} alt={"Palm Court Pool Villa kitchen"} /><img key="photo-bath" className="page-ListingDetail__photo-bath" src={imageUrl("detail-bathroom")} alt={"Palm Court Pool Villa bathroom"} /></section><section className="page-ListingDetail__show-all-photos" data-section="show-all-photos"><Button key="show-photos-button" variant={"tertiary"} size={"s"} onClick={openPhotos}>{"Show all photos"}</Button></section><section className="page-ListingDetail__info-left" data-section="info-left"><Text key="listing-title" as={"h1"} variant={"title"}>{"Palm Court Pool Villa"}</Text><Text key="listing-kind" as={"p"} variant={"body"}>{"Entire pool villa in Ubud, Bali · Peliatan"}</Text><Text key="listing-capacity" as={"p"} variant={"body"} tone={"secondary"}>{"8 guests · 4 bedrooms · 5 beds · 3 baths"}</Text><Text key="listing-rating" as={"p"} variant={"body"}>{"4.96 · 112 reviews"}</Text><Button key="see-all-reviews" variant={"tertiary"} size={"s"}>{"See all reviews"}</Button><Text key="listing-price" as={"p"} variant={"body"}>{"$2,900 HKD"}{" "}{"$2,600 HKD night"}</Text><Text key="listing-description" as={"p"} variant={"body"}>{"A private pool villa set in a walled garden on the edge of the rice fields. The courtyard opens from the living room to a 12-metre lap pool, and the upper terrace looks across the jungle canopy to the river valley."}</Text><Text key="sleeping-title" as={"h2"} variant={"title"}>{"Sleeping arrangements"}</Text><Tile key="sleep-1" variant={"selectable"} selected={sleep1Selected} onSelectedChange={selectSleep1}>{"Bedroom 1 — 1 king bed"}</Tile><Tile key="sleep-2" variant={"selectable"} selected={sleep2Selected} onSelectedChange={selectSleep2}>{"Bedroom 2 — 2 single beds"}</Tile><Tile key="sleep-3" variant={"selectable"} selected={sleep3Selected} onSelectedChange={selectSleep3}>{"Bedroom 3 — 1 queen bed"}</Tile><Tile key="sleep-4" variant={"selectable"} selected={sleep4Selected} onSelectedChange={selectSleep4}>{"Living area — 1 sofa bed"}</Tile><Text key="where-title" as={"h2"} variant={"title"}>{"Where you'll be"}</Text><Text key="where-text" as={"p"} variant={"body"}>{"Peliatan, Ubud — 15 minutes to Ubud centre by scooter."}</Text><Link key="open-map" variant={"default"} external={true} href={"https://www.google.com/maps/search/?api=1&query=Palm+Court+Pool+Villa,+Ubud,+Bali"}>{"Open in Google Maps"}</Link></section><section className="page-ListingDetail__info-host" data-section="info-host"><img key="host-avatar" className="page-ListingDetail__host-avatar" src={imageUrl("users-icon4")} alt={"Wayan, the host"} /><Text key="host-line" as={"span"} variant={"body"}>{"Hosted by Wayan · Superhost · 6 years of hosting"}</Text><Button key="message-host" variant={"tertiary"} size={"s"} children={messageHostLabel} onClick={messageHost}></Button></section><section className="page-ListingDetail__info-right" data-section="info-right"><Card key="reservation-card" type={"reservation"} priceOriginal={"$2,900 HKD"} price={"$2,600 HKD"} priceUnit={"night"} rating={"4.96"} reviewCount={"112 reviews"} checkInLabel={"CHECK-IN"} checkIn={"Dec 18"} checkOutLabel={"CHECKOUT"} checkOut={"Dec 20"} guestsLabel={"GUESTS"} guests={"6 guests"} reserveLabel={"Reserve"} lineItems={[{"label":"2 nights × $2,600","amount":"$5,200 HKD"},{"label":"Cleaning fee","amount":"$480 HKD"},{"label":"Service fee","amount":"$660 HKD"},{"label":"Dry-season discount","amount":"-$560 HKD","tone":"success"}]} totalLabel={"Total before taxes"} total={"$5,780 HKD"} note={reservationNote} onReserveClick={reserveStay}></Card></section><section className="page-ListingDetail__reviews-heading" data-section="reviews-heading"><Text key="reviews-title" as={"h2"} variant={"title"}>{"4.96 · Overall rating"}</Text></section><section className="page-ListingDetail__reviews-scale" data-section="reviews-scale"><Review key="rating-scale" type={"scale"} scales={[{"label":"Cleanliness","value":4.9},{"label":"Accuracy","value":5},{"label":"Check-in","value":4.9},{"label":"Communication","value":4.9},{"label":"Location","value":4.8},{"label":"Value","value":4.9}]}></Review></section><section className="page-ListingDetail__reviews-filters" data-section="reviews-filters"><Tile key="filter-cleanliness" variant={"selectable"} selected={dimCleanlinessSelected} onSelectedChange={toggleDimCleanliness}>{"Cleanliness"}</Tile><Tile key="filter-accuracy" variant={"selectable"} selected={dimAccuracySelected} onSelectedChange={toggleDimAccuracy}>{"Accuracy"}</Tile><Tile key="filter-checkin" variant={"selectable"} selected={dimCheckinSelected} onSelectedChange={toggleDimCheckin}>{"Check-in"}</Tile><Tile key="filter-communication" variant={"selectable"} selected={dimCommunicationSelected} onSelectedChange={toggleDimCommunication}>{"Communication"}</Tile><Tile key="filter-location" variant={"selectable"} selected={dimLocationSelected} onSelectedChange={toggleDimLocation}>{"Location"}</Tile><Tile key="filter-value" variant={"selectable"} selected={dimValueSelected} onSelectedChange={toggleDimValue}>{"Value"}</Tile></section><section className="page-ListingDetail__review-pair-1" data-section="review-pair-1"><Tag key="tag-mei" tone={"neutral"} size={"sm"} hidden={review1Hidden}>{"Cleanliness"}</Tag><Review key="review-mei" type={"review"} name={"Mei"} date={"November 2026"} rating={"5"} body={"The pool courtyard is exactly like the photos — we spent the whole sunset on the deck. Kitchen is properly equipped for cooking for a group."} avatarAlt={"Mei"} avatarSrc={reviewAvatar1} hidden={review1Hidden}></Review><Tag key="tag-daniel" tone={"neutral"} size={"sm"} hidden={review2Hidden}>{"Check-in"}</Tag><Review key="review-daniel" type={"review"} name={"Daniel"} date={"October 2026"} rating={"5"} body={"Wayan left us a welcome offering and clear gate instructions. Quiet at night, jungle sounds in the morning."} avatarAlt={"Daniel"} avatarSrc={reviewAvatar2} hidden={review2Hidden}></Review></section><section className="page-ListingDetail__review-pair-2" data-section="review-pair-2"><Tag key="tag-sofia" tone={"neutral"} size={"sm"} hidden={review3Hidden}>{"Location"}</Tag><Review key="review-sofia" type={"review"} name={"Sofia"} date={"October 2026"} rating={"4"} body={"Lovely escape, only downside is you really need a scooter or car — the nearest café is a 10-minute drive."} avatarAlt={"Sofia"} avatarSrc={reviewAvatar3} hidden={review3Hidden}></Review><Tag key="tag-aiko" tone={"neutral"} size={"sm"} hidden={review4Hidden}>{"Value"}</Tag><Review key="review-aiko" type={"review"} name={"Aiko"} date={"September 2026"} rating={"5"} body={"Booked for a birthday trip and it was perfect — the BBQ deck and pool lights at night are magical."} avatarAlt={"Aiko"} avatarSrc={reviewAvatar4} hidden={review4Hidden}></Review></section><section className="page-ListingDetail__review-pair-3" data-section="review-pair-3"><Tag key="tag-tom" tone={"neutral"} size={"sm"} hidden={review5Hidden}>{"Communication"}</Tag><Review key="review-tom" type={"review"} name={"Tom"} date={"September 2026"} rating={"5"} body={"Spotless villa, friendly staff, and the gate code arrived early. Would return."} avatarAlt={"Tom"} avatarSrc={reviewAvatar5} hidden={review5Hidden}></Review></section><section className="page-ListingDetail__reviews-more" data-section="reviews-more"><Button key="show-all-reviews" variant={"tertiary"} onClick={showAllReviewsMessage}>{"Show all 112 reviews"}</Button><Text key="reviews-message" as={"p"} variant={"body-sm"} tone={"secondary"} children={reviewsMessage}></Text></section><section className="page-ListingDetail__things-to-know" data-section="things-to-know"><Text key="know-title" as={"h2"} variant={"title"}>{"Things to know"}</Text><Text key="know-checkin-head" as={"h3"} variant={"body"}>{"Check-in time"}</Text><Text key="know-checkin-body" as={"p"} variant={"body"}>{"After 3:00 pm. Self check-in with a gate code sent the day before."}</Text><Text key="know-booking-head" as={"h3"} variant={"body"}>{"Booking conditions"}</Text><Text key="know-booking-body" as={"p"} variant={"body"}>{"Free cancellation for 48 hours."}</Text><Button key="know-booking-toggle" variant={"tertiary"} size={"s"} children={bookingToggleLabel} onClick={toggleBooking}></Button><Text key="know-booking-extra-1" as={"p"} variant={"body"} children={bookingExtra1}></Text><Text key="know-booking-extra-2" as={"p"} variant={"body"} children={bookingExtra2}></Text><Text key="know-rules-head" as={"h3"} variant={"body"}>{"House rules"}</Text><Text key="know-rules-body" as={"p"} variant={"body"}>{"No smoking indoors. No parties. Pool open 7:00 am–10:00 pm."}</Text><Button key="know-rules-toggle" variant={"tertiary"} size={"s"} children={rulesToggleLabel} onClick={toggleRules}></Button><Text key="know-rules-extra-1" as={"p"} variant={"body"} children={rulesExtra1}></Text><Text key="know-rules-extra-2" as={"p"} variant={"body"} children={rulesExtra2}></Text><Text key="know-safety-head" as={"h3"} variant={"body"}>{"Safety & property details"}</Text><Text key="know-safety-body" as={"p"} variant={"body"}>{"Smoke alarms, first-aid kit and a pool depth marker are on site."}</Text></section><section className="page-ListingDetail__footer-breadcrumb" data-section="footer-breadcrumb"><Link key="crumb-home" variant={"default"} href={"/"}>{"Airbnb"}</Link><Text key="crumb-sep-1" as={"span"} variant={"body-sm"} tone={"secondary"}>{">"}</Text><Link key="crumb-ubud" variant={"default"}>{"Ubud, Bali"}</Link><Text key="crumb-sep-2" as={"span"} variant={"body-sm"} tone={"secondary"}>{">"}</Text><Link key="crumb-peliatan" variant={"default"}>{"Peliatan"}</Link></section><section className="page-ListingDetail__footer-help" data-section="footer-help"><Link key="help-center" variant={"default"}>{"Help Center"}</Link><Link key="help-aircover" variant={"default"}>{"AirCover"}</Link><Link key="help-cancellation" variant={"default"}>{"Cancellation options"}</Link><Link key="help-report" variant={"default"}>{"Report this listing"}</Link></section><section className="page-ListingDetail__footer-legal" data-section="footer-legal"><Text key="legal-copyright" as={"span"} variant={"body-sm"} tone={"secondary"}>{"© 2026 Airbnb, Inc."}</Text><Link key="legal-privacy" variant={"default"}>{"Privacy"}</Link><Link key="legal-settings" variant={"default"}>{"Settings"}</Link><Link key="legal-terms" variant={"default"}>{"Terms"}</Link></section><section className="page-ListingDetail__photo-overlay" data-section="photo-overlay"><Modal key="photos-modal" size={"lg"} open={photosOpen} onClose={closePhotos}><img key="overlay-photo-1" className="page-ListingDetail__overlay-photo-1" src={imageUrl("detail-house-front")} alt={"Palm Court Pool Villa front and pool courtyard"} /><img key="overlay-photo-2" className="page-ListingDetail__overlay-photo-2" src={imageUrl("detail-living-room")} alt={"Palm Court Pool Villa living room"} /><img key="overlay-photo-3" className="page-ListingDetail__overlay-photo-3" src={imageUrl("detail-bedroom")} alt={"Palm Court Pool Villa bedroom"} /><img key="overlay-photo-4" className="page-ListingDetail__overlay-photo-4" src={imageUrl("detail-kitchen")} alt={"Palm Court Pool Villa kitchen"} /><img key="overlay-photo-5" className="page-ListingDetail__overlay-photo-5" src={imageUrl("detail-bathroom")} alt={"Palm Court Pool Villa bathroom"} /><IconButton key="overlay-close" variant={"ghost"} label={"Close the photo overlay"} onClick={closePhotos}><Icon key="overlay-close-icon" name={"close"} decorative={true}></Icon></IconButton></Modal></section></main>);
}
