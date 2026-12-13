/* @ds-generated 4650abfccde1267b — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card } from "./Card";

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
