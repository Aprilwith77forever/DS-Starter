import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Review } from "./Review";

/* Browser zoom and OS display scaling snap hairlines to whole device pixels, so
   these plays assert colors, weights, structure and presence rather than exact
   px values, none of which depend on the display scale. */
const styleOf = (element: Element | null) =>
  element ? element.ownerDocument.defaultView?.getComputedStyle(element) : undefined;

const REVIEW_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2429-381";

const meta = {
  title: "Components/Review",
  component: Review,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: REVIEW_FIGMA_URL },
  },
  args: {
    type: "scale",
    scales: [
      { label: "Cleanliness", value: 4.8 },
      { label: "Accuracy", value: 4.8 },
      { label: "Communication", value: 4.8 },
      { label: "Location", value: 4.8 },
      { label: "Check-in", value: 4.8 },
      { label: "Value", value: 4.8 },
    ],
  },
  argTypes: {
    type: { control: "inline-radio", options: ["scale", "review"] },
  },
} satisfies Meta<typeof Review>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 2429:387 — Review type=Review Scale, 309×196. */
export const ReviewScale: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-review");
    const styles = styleOf(root);
    /* The scale variant is transparent, unlike the review card. */
    await expect(styles?.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(root.querySelectorAll(".ds-review__row")).toHaveLength(6);
    await expect(root).toHaveTextContent("Cleanliness");
    await expect(root).toHaveTextContent("Value");
    const track = root.querySelector(".ds-review__track");
    const fill = root.querySelector(".ds-review__fill");
    await expect(styleOf(track)?.backgroundColor).toBe("rgb(211, 211, 211)");
    await expect(styleOf(fill)?.backgroundColor).toBe("rgb(34, 34, 34)");
    /* 4.8 of 5 is 96 percent of the track; computed style resolves it to px. */
    const trackWidth = Number.parseFloat(styleOf(track)?.width ?? "0");
    const fillWidth = Number.parseFloat(styleOf(fill)?.width ?? "0");
    await expect(Math.abs(fillWidth / trackWidth - 0.96) < 0.01).toBe(true);
    const value = root.querySelector(".ds-review__value");
    await expect(styleOf(value)?.fontWeight).toBe("500");
    /* The scale draws neither the star nor the avatar. */
    await expect(root.querySelector(".ds-review__star")).toBeNull();
    await expect(root.querySelector(".ds-review__avatar")).toBeNull();
    await expect(
      root.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])'),
    ).toHaveLength(0);
  },
};

/** Figma 2429:535 — Review type=Review, 535×114. */
export const ReviewRow: Story = {
  args: {
    type: "review",
    name: "Hanna",
    date: "January 2023",
    rating: "4.5",
    body:
      "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
    scales: undefined,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-review");
    const styles = styleOf(root);
    await expect(styles?.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(root).toHaveTextContent("Hanna");
    await expect(root).toHaveTextContent("January 2023");
    await expect(root).toHaveTextContent("4.5");
    await expect(root).toHaveTextContent("We had a delightful stay!");
    const name = root.querySelector(".ds-review__name");
    await expect(styleOf(name)?.fontWeight).toBe("600");
    const date = root.querySelector(".ds-review__date");
    await expect(styleOf(date)?.color).toBe("rgb(113, 113, 113)");
    /* The star is pink here, unlike the Card and Button stars. */
    const starPath = root.querySelector(".ds-review__star path");
    await expect(styleOf(starPath)?.fill).toBe("rgb(246, 71, 95)");
    /* The avatar placeholder shows until a real photo is supplied. */
    const avatar = root.querySelector(".ds-review__avatar");
    await expect(styleOf(avatar)?.backgroundColor).toBe("rgb(221, 221, 221)");
    await expect(root.querySelector(".ds-review__avatar-img")).toBeNull();
    /* The review card draws no scale rows. */
    await expect(root.querySelector(".ds-review__track")).toBeNull();
    await expect(
      root.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])'),
    ).toHaveLength(0);
  },
};
