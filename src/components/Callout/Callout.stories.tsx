import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

/* Browser zoom and OS display scaling snap hairlines to whole device pixels, so
   these plays assert colors, weights, structure and presence rather than exact
   px values, none of which depend on the display scale. */
const styleOf = (element: Element | null) =>
  element ? element.ownerDocument.defaultView?.getComputedStyle(element) : undefined;

const CALLOUT_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=235-2641";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: CALLOUT_FIGMA_URL },
  },
  args: {
    type: "highlight",
    lead: "This is a rare find.",
    body: "Hope’s place on Airbnb is usually fully booked.",
  },
  argTypes: {
    type: { control: "inline-radio", options: ["highlight", "cancelation"] },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 235:2640 — Property 1=Property Highlight, 349×86. */
export const PropertyHighlight: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-callout");
    const styles = styleOf(root);
    await expect(styles?.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(styles?.borderTopColor).toBe("rgb(221, 221, 221)");
    await expect(root).toHaveTextContent("This is a rare find.");
    await expect(root).toHaveTextContent("Hope’s place on Airbnb is usually fully booked.");
    /* The brand mark is four drawn paths; the fifth path in the markup lives
       inside the mask and is not part of the artwork. */
    await expect(root.querySelectorAll(".ds-callout__icon svg > path")).toHaveLength(4);
    const fill = root.querySelector(".ds-callout__icon-fill");
    const stroke = root.querySelector(".ds-callout__icon-stroke");
    await expect(styleOf(fill)?.fill).toBe("rgb(246, 215, 223)");
    await expect(styleOf(stroke)?.stroke).toBe("rgb(208, 54, 96)");
    /* Mixed weight inside one paragraph: semibold lead, regular remainder. */
    const lead = root.querySelector(".ds-callout__lead");
    await expect(styleOf(lead)?.fontWeight).toBe("600");
    await expect(styleOf(lead)?.fontSize).toBe("16px");
    /* Presentational: nothing inside is focusable. */
    await expect(
      root.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])'),
    ).toHaveLength(0);
  },
};

/** Figma 235:2639 — Property 1=Cancelation, 361×165. */
export const Cancelation: Story = {
  args: {
    type: "cancelation",
    heading: "Your reservation",
    status: "CANCELED",
    name: "tiny house, tiny farm",
    code: "Reservation code: XMPQKAPZ6D",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-callout");
    await expect(root).toHaveTextContent("Your reservation");
    await expect(root).toHaveTextContent("CANCELED");
    await expect(root).toHaveTextContent("tiny house, tiny farm");
    await expect(root).toHaveTextContent("Reservation code: XMPQKAPZ6D");
    const status = root.querySelector(".ds-callout__status");
    await expect(styleOf(status)?.color).toBe("rgb(193, 53, 21)");
    const heading = root.querySelector(".ds-callout__heading");
    await expect(styleOf(heading)?.fontSize).toBe("18px");
    await expect(styleOf(heading)?.fontWeight).toBe("600");
    /* The cancelation variant draws no brand mark, and the photo slot is the
       flat placeholder until a real image is supplied. */
    await expect(root.querySelector(".ds-callout__icon")).toBeNull();
    await expect(root.querySelector(".ds-callout__img")).toBeNull();
    const photo = root.querySelector(".ds-callout__photo");
    await expect(styleOf(photo)?.backgroundColor).toBe("rgb(221, 221, 221)");
    await expect(
      root.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])'),
    ).toHaveLength(0);
  },
};
