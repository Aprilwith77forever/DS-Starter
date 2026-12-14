/* @ds-generated 4650abfccde1267b — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { Card } from "./Card";
import type { CardProps } from "./Card";

/* Browser zoom and OS display scaling snap hairlines to whole device pixels, so a
   computed 1px border can come back as 0.666667px at 150 percent zoom and Ctrl+0
   does not undo OS scaling. Comparing with a tolerance of one device pixel keeps
   these assertions honest on any display without pinning them to a scale factor. */
const nearPx = (actual: string | undefined, expectedPx: number) => {
  const value = Number.parseFloat(actual ?? "");
  if (!Number.isFinite(value)) return false;
  const dpr = typeof window === "undefined" ? 1 : window.devicePixelRatio || 1;
  return Math.abs(value - expectedPx) <= Math.max(1 / dpr, expectedPx * 0.01);
};

const FIGMA_URL =
  "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5400";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A surface that groups related content." } },
  },
  args: { children: "Card" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

/* ── type="default" from Figma component set 238:2378, variant 238:2494.
   The Default story above stays byte-identical on purpose: it renders the generic
   surface, which is what the kit's own interaction check looks at. ── */

const CARD_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=238-2494";

/** Figma 238:2494 — Card type= Default Card, 303×387. */
export const DefaultCard: Story = {
  args: {
    type: "default",
    title: "Groveland, California",
    metaLines: ["Yosemite National Park", "Oct 23 - 28"],
    price: "$289",
    priceUnit: "night",
    rating: "4.91",
    children: undefined,
  },
  parameters: {
    design: { type: "figma", url: CARD_FIGMA_URL },
    /* Preview-only background. The Figma card root is transparent, so the
       surrounding canvas is Shade 01. This never moves into Card.css. */
    backgrounds: {
      default: "figma-canvas",
      values: [{ name: "figma-canvas", value: "#FFFFFF" }],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const styles = canvasElement.ownerDocument.defaultView?.getComputedStyle(card);
    await expect(card).toBeInTheDocument();
    await expect(card).toHaveTextContent("Groveland, California");
    await expect(card).toHaveTextContent("Yosemite National Park");
    await expect(card).toHaveTextContent("Oct 23 - 28");
    await expect(card).toHaveTextContent("$289 night");
    await expect(card).toHaveTextContent("4.91");
    /* The root carries no paint; only the media block is opaque. */
    await expect(styles?.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(nearPx(styles?.width, 303)).toBe(true);
    await expect(styles?.boxShadow).toBe("none");
    const media = card.querySelector(".ds-card__media");
    const mediaStyles = media
      ? canvasElement.ownerDocument.defaultView?.getComputedStyle(media)
      : undefined;
    await expect(mediaStyles?.backgroundColor).toBe("rgb(176, 176, 176)");
    await expect(nearPx(mediaStyles?.borderTopLeftRadius, 12)).toBe(true);
    /* All three Figma assets are drawn: heart path, star path, five dots. */
    await expect(card.querySelector(".ds-card__heart path")).not.toBeNull();
    await expect(card.querySelector(".ds-card__star svg path")).not.toBeNull();
    await expect(card.querySelectorAll(".ds-card__dots circle")).toHaveLength(5);
    /* Revision 12, a deliberate deviation from Figma: this star fills with the
       primary color, while the rating number beside it keeps the text color and
       the path stays the verbatim source geometry. */
    const starPath = card.querySelector(".ds-card__star svg path");
    const ratingRow = card.querySelector(".ds-card__rating");
    await expect(
      canvasElement.ownerDocument.defaultView?.getComputedStyle(starPath as Element).fill,
    ).toBe("rgb(255, 56, 92)");
    await expect(
      canvasElement.ownerDocument.defaultView?.getComputedStyle(ratingRow as Element).color,
    ).toBe("rgb(34, 34, 34)");
    await expect(starPath?.getAttribute("d")?.startsWith("M6.54356 0.286448C6.72397")).toBe(true);
    /* Presentational: nothing inside the card is focusable. */
    await expect(
      card.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])'),
    ).toHaveLength(0);
  },
};

const SLEEP_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=238-2379";

/** Figma 238:2379 — Card type= Sleep Card, 319×268. */
export const SleepCard: Story = {
  args: {
    type: "sleep",
    title: "Bedroom 2",
    metaLines: ["2 single beds"],
    children: undefined,
  },
  parameters: {
    design: { type: "figma", url: SLEEP_FIGMA_URL },
    backgrounds: {
      default: "figma-canvas",
      values: [{ name: "figma-canvas", value: "#FFFFFF" }],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView;
    const card = canvas.getByTestId("ds-card");
    const styles = view?.getComputedStyle(card);
    await expect(card).toHaveTextContent("Bedroom 2");
    await expect(card).toHaveTextContent("2 single beds");
    await expect(nearPx(styles?.width, 319)).toBe(true);
    await expect(styles?.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styles?.boxShadow).toBe("none");
    const media = card.querySelector(".ds-card__media");
    await expect(nearPx(media ? view?.getComputedStyle(media).height : "", 212)).toBe(true);
    await expect(media ? view?.getComputedStyle(media).backgroundColor : "").toBe(
      "rgb(176, 176, 176)",
    );
    const title = card.querySelector(".ds-card__title");
    const titleStyles = title ? view?.getComputedStyle(title) : undefined;
    await expect(nearPx(titleStyles?.fontSize, 16)).toBe(true);
    await expect(titleStyles?.fontWeight).toBe("500");
    await expect(titleStyles?.color).toBe("rgb(34, 34, 34)");
    const meta = card.querySelector(".ds-card__meta");
    await expect(meta ? view?.getComputedStyle(meta).color : "").toBe("rgb(94, 94, 94)");
    /* The Sleep Card draws no heart, no star and no photo dots. */
    await expect(card.querySelector(".ds-card__heart")).toBeNull();
    await expect(card.querySelector(".ds-card__star")).toBeNull();
    await expect(card.querySelector(".ds-card__dots")).toBeNull();
  },
};

const RESERVATION_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=238-2383";

/** Figma 238:2383 — Card type= Reservation Card, 373×532. */
export const ReservationCard: Story = {
  args: {
    type: "reservation",
    priceOriginal: "$500",
    price: "$440",
    priceUnit: "night",
    rating: "4.99",
    reviewCount: "337 reviews",
    checkInLabel: "CHECK-IN",
    checkIn: "2/6/2023",
    checkOutLabel: "CHECKOUT",
    checkOut: "2/11/2023",
    guestsLabel: "GUESTS",
    guests: "1 guest",
    reserveLabel: "Reserve",
    note: "You won’t be charged yet",
    lineItems: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "-$300", tone: "success" },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    totalLabel: "Total before taxes",
    total: "$2,400",
    children: undefined,
  },
  parameters: {
    design: { type: "figma", url: RESERVATION_FIGMA_URL },
    backgrounds: {
      default: "figma-canvas",
      values: [{ name: "figma-canvas", value: "#FFFFFF" }],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView;
    const card = canvas.getByTestId("ds-card");
    const styles = view?.getComputedStyle(card);
    /* Opaque surface with a hairline border, the large radius and the elevation shadow. */
    await expect(nearPx(styles?.width, 373)).toBe(true);
    await expect(styles?.backgroundColor).toBe("rgb(255, 255, 255)");
    /* The hairline border is the value that browser zoom and OS scaling snap to
       device pixels, so assert its color, style and a non-zero width rather than
       an exact 1px, which reads back as 0.666667px at 150 percent zoom. */
    await expect(styles?.borderTopStyle).toBe("solid");
    await expect(styles?.borderTopColor).toBe("rgb(221, 221, 221)");
    await expect(Number.parseFloat(styles?.borderTopWidth ?? "0") > 0).toBe(true);
    await expect(nearPx(styles?.borderTopLeftRadius, 12)).toBe(true);
    await expect(styles?.boxShadow).not.toBe("none");
    /* Every text field Figma draws. */
    await expect(card).toHaveTextContent("$500");
    await expect(card).toHaveTextContent("$440");
    await expect(card).toHaveTextContent("night");
    await expect(card).toHaveTextContent("4.99");
    await expect(card).toHaveTextContent("337 reviews");
    await expect(card).toHaveTextContent("CHECK-IN");
    await expect(card).toHaveTextContent("2/6/2023");
    await expect(card).toHaveTextContent("CHECKOUT");
    await expect(card).toHaveTextContent("2/11/2023");
    await expect(card).toHaveTextContent("GUESTS");
    await expect(card).toHaveTextContent("1 guest");
    await expect(card).toHaveTextContent("Reserve");
    await expect(card).toHaveTextContent("Total before taxes");
    await expect(card).toHaveTextContent("$2,400");
    /* Four fee rows, and the discount one is the success color. */
    await expect(card.querySelectorAll(".ds-card__line")).toHaveLength(4);
    const discount = card.querySelector(".ds-card__line-amount-success");
    await expect(discount ? view?.getComputedStyle(discount).color : "").toBe("rgb(0, 138, 5)");
    /* The Reserve block carries the kit gradient token and nothing hand-authored. */
    const reserve = card.querySelector(".ds-card__reserve");
    await expect(
      reserve ? view?.getComputedStyle(reserve).backgroundImage.startsWith("url(") : false,
    ).toBe(true);
    /* All five Reservation assets are drawn; the heart and photo dots are not. */
    await expect(card.querySelector(".ds-card__strike line")).not.toBeNull();
    await expect(card.querySelector(".ds-card__star svg path")).not.toBeNull();
    /* Revision 12's primary star is scoped to the Default Card, so this star
       keeps the text color the source declares. */
    const reservationStar = card.querySelector(".ds-card__star svg path");
    await expect(reservationStar ? view?.getComputedStyle(reservationStar).fill : "").toBe(
      "rgb(34, 34, 34)",
    );
    await expect(card.querySelector(".ds-card__dot circle")).not.toBeNull();
    await expect(card.querySelectorAll(".ds-card__guests-outline path")).toHaveLength(2);
    await expect(card.querySelector(".ds-card__divider line")).not.toBeNull();
    await expect(card.querySelector(".ds-card__heart")).toBeNull();
    await expect(card.querySelector(".ds-card__dots")).toBeNull();
    /* Presentational: the Reserve block is not a button and nothing is focusable. */
    await expect(card.querySelectorAll("button")).toHaveLength(0);
    await expect(
      card.querySelectorAll('a[href], input, [tabindex]:not([tabindex="-1"])'),
    ).toHaveLength(0);
  },
};

/* ── Revision 5, uncontrolled in revision 10: the heart as a real toggle. Both
   heart stories reuse the Default Card's Figma sample copy, so the only
   difference from DefaultCard is the heart itself — and DefaultCard stays
   byte-identical, because it passes no callback and so still renders the plain
   SVG. The part now owns the saved flag, so the filled look is reached the only
   way a consumer can reach it: by clicking. ── */

const HEART_CARD_ARGS = {
  type: "default" as const,
  title: "Groveland, California",
  metaLines: ["Yosemite National Park", "Oct 23 - 28"],
  price: "$289",
  priceUnit: "night",
  rating: "4.91",
  children: undefined,
};

/* Preview-only background, as in the stories above: the card root is transparent
   in Figma, so the canvas is Shade 01. This never moves into Card.css. */
const CANVAS_BACKGROUNDS = {
  default: "figma-canvas",
  values: [{ name: "figma-canvas", value: "#FFFFFF" }],
};

const HEART_PARAMETERS = {
  design: { type: "figma", url: CARD_FIGMA_URL },
  backgrounds: CANVAS_BACKGROUNDS,
};

/** Figma 238:2494 with `onHeartToggle` — the heart as a real button, toggling
    both ways and reporting every click. */
export const DefaultCardHeartToggle: Story = {
  args: { ...HEART_CARD_ARGS, onHeartToggle: fn() },
  parameters: HEART_PARAMETERS,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView;
    const card = canvas.getByTestId("ds-card");
    const heart = card.querySelector(".ds-card__heart");
    const path = card.querySelector(".ds-card__heart path");

    /* A real button, named without rendering the name, reporting its state. */
    await expect(heart?.tagName).toBe("BUTTON");
    await expect(heart?.getAttribute("aria-label")).toBe("Save this stay");
    await expect(heart?.getAttribute("aria-pressed")).toBe("false");

    /* The reviewed geometry: the same 24 box, 16 from the media's top and right. */
    const heartStyles = heart ? view?.getComputedStyle(heart) : undefined;
    await expect(nearPx(heartStyles?.width, 24)).toBe(true);
    await expect(nearPx(heartStyles?.height, 24)).toBe(true);
    await expect(nearPx(heartStyles?.top, 16)).toBe(true);
    await expect(nearPx(heartStyles?.right, 16)).toBe(true);
    await expect(heartStyles?.borderTopWidth).toBe("0px");
    await expect(heartStyles?.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(heartStyles?.cursor).toBe("pointer");

    /* Unsaved: the source's own #222222 at 30 percent, with its 2px white stroke. */
    const pathStyles = path ? view?.getComputedStyle(path) : undefined;
    await expect(pathStyles?.fill).toBe("rgb(34, 34, 34)");
    await expect(pathStyles?.fillOpacity).toBe("0.3");
    await expect(pathStyles?.stroke).toBe("rgb(255, 255, 255)");
    await expect(nearPx(pathStyles?.strokeWidth, 2)).toBe(true);

    /* Nothing else in the card moved: the dots, the star and the text remain. */
    await expect(card.querySelectorAll(".ds-card__dots circle")).toHaveLength(5);
    await expect(card.querySelector(".ds-card__star svg path")).not.toBeNull();
    await expect(card).toHaveTextContent("$289 night");

    /* The keyboard reaches the heart, and focus is visible inside the media
       block even though that block clips its own contents. */
    await userEvent.tab();
    await expect(heart).toHaveFocus();
    await expect(view?.getComputedStyle(heart as Element).outlineStyle).not.toBe("none");

    /* One click fills it and reports once; the part owns the flag now. */
    await userEvent.click(heart as HTMLButtonElement);
    await expect(args.onHeartToggle).toHaveBeenCalledTimes(1);
    await expect(heart?.getAttribute("aria-pressed")).toBe("true");
    await expect(heart?.classList.contains("ds-card__heart--saved")).toBe(true);
    const savedStyles = path ? view?.getComputedStyle(path) : undefined;
    await expect(savedStyles?.fill).toBe("rgb(255, 56, 92)");
    await expect(savedStyles?.fillOpacity).toBe("1");
    await expect(savedStyles?.stroke).toBe("rgb(255, 255, 255)");

    /* A second click empties it again, and reports again. */
    await userEvent.click(heart as HTMLButtonElement);
    await expect(args.onHeartToggle).toHaveBeenCalledTimes(2);
    await expect(heart?.getAttribute("aria-pressed")).toBe("false");
    await expect(heart?.classList.contains("ds-card__heart--saved")).toBe(false);
    const emptiedStyles = path ? view?.getComputedStyle(path) : undefined;
    await expect(emptiedStyles?.fill).toBe("rgb(34, 34, 34)");
    await expect(emptiedStyles?.fillOpacity).toBe("0.3");
  },
};

/** Figma 238:2494 after one click — the filled heart, in the primary color. */
export const DefaultCardHeartSaved: Story = {
  args: { ...HEART_CARD_ARGS, onHeartToggle: fn() },
  parameters: HEART_PARAMETERS,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView;
    const card = canvas.getByTestId("ds-card");
    const heart = card.querySelector(".ds-card__heart");
    const path = card.querySelector(".ds-card__heart path");

    /* A fresh render starts unsaved, which is what a reloaded page shows. */
    await expect(heart?.classList.contains("ds-card__heart--saved")).toBe(false);
    await expect(heart?.getAttribute("aria-pressed")).toBe("false");

    /* The saved look is reached the only way a consumer can reach it. */
    await userEvent.click(heart as HTMLButtonElement);
    await expect(args.onHeartToggle).toHaveBeenCalledTimes(1);
    await expect(heart?.classList.contains("ds-card__heart--saved")).toBe(true);
    await expect(heart?.getAttribute("aria-pressed")).toBe("true");

    /* Filled with #FF385C at full opacity; the stroke and the box are unchanged. */
    const pathStyles = path ? view?.getComputedStyle(path) : undefined;
    await expect(pathStyles?.fill).toBe("rgb(255, 56, 92)");
    await expect(pathStyles?.fillOpacity).toBe("1");
    await expect(pathStyles?.stroke).toBe("rgb(255, 255, 255)");
    await expect(nearPx(pathStyles?.strokeWidth, 2)).toBe(true);
    const heartStyles = heart ? view?.getComputedStyle(heart) : undefined;
    await expect(nearPx(heartStyles?.width, 24)).toBe(true);
    await expect(nearPx(heartStyles?.top, 16)).toBe(true);
    await expect(nearPx(heartStyles?.right, 16)).toBe(true);

    /* The verbatim path of Figma asset 584f1590 is still the one being drawn. */
    await expect(path?.getAttribute("d")?.startsWith("M7 3C4.239 3 2 5.216 2 7.95")).toBe(true);
  },
};

/**
 * The heart props belong to the Default Card alone: Figma draws no heart in the
 * Sleep or the Reservation variant, so neither renders one and neither gains a
 * button, even when the callback is passed.
 */
export const HeartlessVariants: Story = {
  parameters: { backgrounds: CANVAS_BACKGROUNDS },
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
      <Card
        type="sleep"
        title="Bedroom 2"
        metaLines={["2 single beds"]}
        onHeartToggle={fn()}
      />
      <Card
        type="reservation"
        price="$440"
        priceUnit="night"
        reserveLabel="Reserve"
        onHeartToggle={fn()}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByTestId("ds-card")).toHaveLength(2);
    await expect(canvasElement.querySelectorAll(".ds-card__heart")).toHaveLength(0);
    await expect(canvasElement.querySelectorAll("button")).toHaveLength(0);
    await expect(
      canvasElement.querySelectorAll('a[href], input, [tabindex]:not([tabindex="-1"])'),
    ).toHaveLength(0);
  },
};

/* ── Revision 6: the Reserve block as a real button. The part holds nothing, so
   this harness holds the reserved flag the way a page does and passes the copy
   the student's document defines through the existing `note` prop: the note is
   the only thing that swaps, and a reload starts over because no state lives
   here. `ReservationCard` above passes no callback and stays byte-identical. ── */

const RESERVE_NOTE = "You won’t be charged yet";
const RESERVE_CONFIRMED = "Reservation requested — Wayan will confirm within 24 hours.";

const RESERVE_CARD_ARGS = {
  type: "reservation" as const,
  priceOriginal: "$500",
  price: "$440",
  priceUnit: "night",
  rating: "4.99",
  reviewCount: "337 reviews",
  checkInLabel: "CHECK-IN",
  checkIn: "2/6/2023",
  checkOutLabel: "CHECKOUT",
  checkOut: "2/11/2023",
  guestsLabel: "GUESTS",
  guests: "1 guest",
  reserveLabel: "Reserve",
  lineItems: [
    { label: "500 x 5 nights", amount: "$2,500" },
    { label: "Long stay discount", amount: "-$300", tone: "success" as const },
    { label: "Cleaning fee", amount: "$200" },
    { label: "Service fee", amount: "$0" },
  ],
  totalLabel: "Total before taxes",
  total: "$2,400",
  children: undefined,
};

/* The reference card on the left is the reviewed non-interactive block; the
   interactive one sits beside it, so the play compares the two live instead of
   repeating numbers that could drift on both sides at once. */
function ReserveHarness({ onReserveClick, ...rest }: CardProps) {
  const [reserved, setReserved] = useState(false);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      <Card {...rest} note={RESERVE_NOTE} />
      <Card
        {...rest}
        note={reserved ? RESERVE_CONFIRMED : RESERVE_NOTE}
        onReserveClick={() => {
          setReserved(true);
          onReserveClick?.();
        }}
      />
    </div>
  );
}

/** Figma 238:2383 with `onReserveClick` — the Reserve block as a real button. */
export const ReservationCardReserve: Story = {
  args: { ...RESERVE_CARD_ARGS, onReserveClick: fn() },
  parameters: {
    design: { type: "figma", url: RESERVATION_FIGMA_URL },
    backgrounds: CANVAS_BACKGROUNDS,
  },
  render: (args) => <ReserveHarness {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView;
    const cards = canvas.getAllByTestId("ds-card");
    await expect(cards).toHaveLength(2);
    const reference = cards[0] as HTMLElement;
    const interactive = cards[1] as HTMLElement;
    const staticBlock = reference.querySelector(".ds-card__reserve");
    const reserve = interactive.querySelector(".ds-card__reserve");

    /* Both halves of the additive contract: no callback, no button, today's DOM. */
    await expect(staticBlock?.tagName).toBe("DIV");
    await expect(reference.querySelectorAll("button")).toHaveLength(0);
    await expect(reserve?.tagName).toBe("BUTTON");
    await expect(reserve?.getAttribute("type")).toBe("button");
    await expect(reserve?.textContent).toBe("Reserve");

    /* The button's box is the static block's box, read live from both. */
    const staticStyles = view?.getComputedStyle(staticBlock as Element);
    const buttonStyles = view?.getComputedStyle(reserve as Element);
    const SHARED_PROPERTIES = [
      "width",
      "height",
      "paddingTop",
      "paddingRight",
      "paddingBottom",
      "paddingLeft",
      "marginTop",
      "marginRight",
      "marginBottom",
      "marginLeft",
      "borderTopLeftRadius",
      "borderTopWidth",
      "borderTopStyle",
      "backgroundImage",
      "backgroundColor",
      "color",
      "fontFamily",
      "fontSize",
      "fontWeight",
      "letterSpacing",
      "lineHeight",
      "display",
      "alignItems",
      "justifyContent",
    ] as const;
    for (const property of SHARED_PROPERTIES) {
      await expect(buttonStyles?.[property]).toBe(staticStyles?.[property]);
    }

    /* And it sits in the same place inside its own card — the assertion that
       would have caught revision 6's lost 19px top margin. */
    const offsetFrom = (block: Element | null, card: HTMLElement) => ({
      top: (block?.getBoundingClientRect().top ?? 0) - card.getBoundingClientRect().top,
      left: (block?.getBoundingClientRect().left ?? 0) - card.getBoundingClientRect().left,
    });
    const staticOffset = offsetFrom(staticBlock, reference);
    const buttonOffset = offsetFrom(reserve, interactive);
    await expect(Math.abs(buttonOffset.top - staticOffset.top) <= 0.5).toBe(true);
    await expect(Math.abs(buttonOffset.left - staticOffset.left) <= 0.5).toBe(true);

    /* The reviewed absolutes the tokens guarantee, on the interactive block. */
    await expect(buttonStyles?.backgroundImage.startsWith("url(")).toBe(true);
    await expect(nearPx(buttonStyles?.width, 325)).toBe(true);
    await expect(nearPx(buttonStyles?.borderTopLeftRadius, 8)).toBe(true);
    await expect(nearPx(buttonStyles?.paddingTop, 16)).toBe(true);
    await expect(nearPx(buttonStyles?.paddingLeft, 24)).toBe(true);
    await expect(buttonStyles?.borderTopWidth).toBe("0px");
    await expect(buttonStyles?.color).toBe("rgb(255, 255, 255)");
    await expect(buttonStyles?.fontSize).toBe("16px");
    await expect(buttonStyles?.fontWeight).toBe("400");
    await expect(buttonStyles?.cursor).toBe("pointer");

    /* Before the click: the documented note, in both cards. */
    await expect(interactive).toHaveTextContent(RESERVE_NOTE);
    await expect(reference).toHaveTextContent(RESERVE_NOTE);

    /* The keyboard reaches it and focus is visible. */
    await userEvent.tab();
    await expect(reserve).toHaveFocus();
    await expect(view?.getComputedStyle(reserve as Element).outlineStyle).not.toBe("none");

    /* One click, one call — and the note is the only thing that swaps. */
    await userEvent.click(reserve as HTMLButtonElement);
    await expect(args.onReserveClick).toHaveBeenCalledTimes(1);
    await expect(interactive).toHaveTextContent(RESERVE_CONFIRMED);
    await expect(interactive).not.toHaveTextContent(RESERVE_NOTE);
    await expect(interactive).toHaveTextContent("$500");
    await expect(interactive).toHaveTextContent("$440");
    await expect(interactive).toHaveTextContent("Total before taxes");
    await expect(interactive).toHaveTextContent("$2,400");
    await expect(interactive.querySelectorAll(".ds-card__line")).toHaveLength(4);
    await expect(interactive.querySelector(".ds-card__divider line")).not.toBeNull();

    /* The reference card never confirmed, and never gained a button. */
    await expect(reference).toHaveTextContent(RESERVE_NOTE);
    await expect(reference).not.toHaveTextContent(RESERVE_CONFIRMED);
    await expect(reference.querySelectorAll("button")).toHaveLength(0);
  },
};

/**
 * Figma 238:2494 with `href` — the Default Card as one real link, beside the
 * same card unlinked. The linked card is the grid item itself rather than a card
 * inside a wrapper, so the two must compute to the same box: the comparison is
 * live, property by property, instead of a restated number.
 */
export const DefaultCardLink: Story = {
  args: { ...HEART_CARD_ARGS, href: "/listing" },
  parameters: HEART_PARAMETERS,
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      <Card {...HEART_CARD_ARGS} />
      <Card {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView;
    const cards = canvas.getAllByTestId("ds-card");
    await expect(cards).toHaveLength(2);
    const plain = cards[0] as HTMLElement;
    const linked = cards[1] as HTMLElement;

    /* One is the reviewed div, the other a real link to the listing. */
    await expect(plain.tagName).toBe("DIV");
    await expect(linked.tagName).toBe("A");
    await expect(linked.getAttribute("href")).toBe("/listing");
    await expect(linked.classList.contains("ds-card--link")).toBe(true);

    /* Same box, same surface, same type — read from both, not from the plan. */
    const plainStyles = view?.getComputedStyle(plain);
    const linkedStyles = view?.getComputedStyle(linked);
    const SHARED_PROPERTIES = [
      "width",
      "height",
      "position",
      "display",
      "flexDirection",
      "gap",
      "paddingTop",
      "paddingRight",
      "paddingBottom",
      "paddingLeft",
      "marginTop",
      "borderTopWidth",
      "borderTopStyle",
      "borderTopLeftRadius",
      "backgroundColor",
      "backgroundImage",
      "boxShadow",
      "color",
      "fontFamily",
      "fontSize",
      "fontWeight",
      "letterSpacing",
      "lineHeight",
      "textDecorationLine",
    ] as const;
    for (const property of SHARED_PROPERTIES) {
      await expect(linkedStyles?.[property]).toBe(plainStyles?.[property]);
    }

    /* The reviewed 303 width, and the one intended difference: a link points. */
    await expect(nearPx(linkedStyles?.width, 303)).toBe(true);
    await expect(nearPx(plainStyles?.width, 303)).toBe(true);
    await expect(plainStyles?.cursor).toBe("auto");
    await expect(linkedStyles?.cursor).toBe("pointer");

    /* The card's contents are unchanged, and nothing interactive is nested in
       the anchor: with no onHeartToggle the heart stays a plain SVG. */
    await expect(linked).toHaveTextContent("Groveland, California");
    await expect(linked).toHaveTextContent("$289 night");
    await expect(linked.querySelector(".ds-card__heart")?.tagName).toBe("svg");
    await expect(linked.querySelectorAll("button")).toHaveLength(0);

    /* Tab reaches the linked card and the kit's own ring shows on it. */
    await userEvent.tab();
    await expect(linked).toHaveFocus();
    await expect(view?.getComputedStyle(linked).outlineStyle).toBe("solid");
    await expect(view?.getComputedStyle(linked).outlineColor).toBe("rgb(255, 56, 92)");
  },
};

/**
 * Figma 238:2494 at a requested width. The first card is the unscaled part, the
 * second asks for 262 — the width that makes four cards plus three 24 gutters
 * equal a 1120 band — and the third is the same scaled card as a link, so
 * revision 9's equality still holds once the card is scaled. Every size is read
 * from the rendered cards and compared as one ratio, so nothing is restated from
 * the plan and a drift in either the CSS width or the TSX base fails here.
 */
export const DefaultCardScaled: Story = {
  args: { ...HEART_CARD_ARGS, width: 262 },
  parameters: HEART_PARAMETERS,
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      <Card {...HEART_CARD_ARGS} />
      <Card {...args} />
      <Card {...args} href="/listing" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView;
    const cards = canvas.getAllByTestId("ds-card");
    await expect(cards).toHaveLength(3);
    const reference = cards[0] as HTMLElement;
    const scaled = cards[1] as HTMLElement;
    const scaledLink = cards[2] as HTMLElement;

    /* Unscaled means untouched: no style attribute at all, and the reviewed box. */
    await expect(reference.getAttribute("style")).toBeNull();
    await expect(scaled.tagName).toBe("DIV");
    await expect(scaledLink.tagName).toBe("A");
    const referenceBox = reference.getBoundingClientRect();
    const scaledBox = scaled.getBoundingClientRect();
    const linkedBox = scaledLink.getBoundingClientRect();
    await expect(nearPx(String(referenceBox.width), 303)).toBe(true);
    await expect(nearPx(String(referenceBox.height), 387)).toBe(true);
    await expect(nearPx(String(scaledBox.width), 262)).toBe(true);
    await expect(nearPx(String(linkedBox.width), 262)).toBe(true);
    await expect(nearPx(String(linkedBox.height), scaledBox.height)).toBe(true);

    /* One ratio everywhere: the card, its media, its body, the heart and the
       heart's inset from the media's top right corner. */
    const ratio = scaledBox.width / referenceBox.width;
    await expect(Math.abs(ratio - 262 / 303) < 0.01).toBe(true);
    const measures = (root: HTMLElement) => {
      const rootBox = root.getBoundingClientRect();
      const media = root.querySelector(".ds-card__media")?.getBoundingClientRect();
      const heart = root.querySelector(".ds-card__heart")?.getBoundingClientRect();
      const body = root.querySelector(".ds-card__body")?.getBoundingClientRect();
      return {
        height: rootBox.height,
        mediaWidth: media?.width ?? 0,
        mediaHeight: media?.height ?? 0,
        bodyHeight: body?.height ?? 0,
        heartWidth: heart?.width ?? 0,
        heartTop: (heart?.top ?? 0) - (media?.top ?? 0),
        heartRight: (media?.right ?? 0) - (heart?.right ?? 0),
      };
    };
    const before = measures(reference);
    const after = measures(scaled);
    /* Geometry with no text in it follows the ratio to within half a pixel. The
       two text-driven heights may sit a pixel or so above it, because a line box
       rounds to device pixels once zoom has scaled the font size, so they get a
       tolerance that still fails loudly if anything stops scaling. */
    const GEOMETRIC = ["mediaWidth", "mediaHeight", "heartWidth", "heartTop", "heartRight"] as const;
    const TEXT_DRIVEN = ["height", "bodyHeight"] as const;
    for (const key of GEOMETRIC) {
      const expected = before[key] * ratio;
      await expect(Math.abs(after[key] - expected) <= 0.5).toBe(true);
    }
    for (const key of TEXT_DRIVEN) {
      const expected = before[key] * ratio;
      await expect(Math.abs(after[key] - expected) <= Math.max(2, expected * 0.02)).toBe(true);
    }

    /* Only size changes: both icon paths, the colors and the copy are the same. */
    const pathIn = (root: HTMLElement) => root.querySelector(".ds-card__heart path");
    await expect(pathIn(scaled)?.getAttribute("d")).toBe(pathIn(reference)?.getAttribute("d"));
    await expect(view?.getComputedStyle(pathIn(scaled) as Element).fill).toBe(
      view?.getComputedStyle(pathIn(reference) as Element).fill,
    );
    await expect(view?.getComputedStyle(pathIn(scaled) as Element).stroke).toBe("rgb(255, 255, 255)");
    const titleIn = (root: HTMLElement) => root.querySelector(".ds-card__title") as Element;
    await expect(view?.getComputedStyle(titleIn(scaled)).color).toBe(
      view?.getComputedStyle(titleIn(reference)).color,
    );
    await expect(scaled.querySelectorAll(".ds-card__dots circle")).toHaveLength(5);
    await expect(scaled).toHaveTextContent("Groveland, California");
    await expect(scaled).toHaveTextContent("$289 night");
    await expect(scaled).toHaveTextContent("4.91");
  },
};
