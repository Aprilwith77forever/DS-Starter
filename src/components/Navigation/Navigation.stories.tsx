import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Navigation } from "./Navigation";

/* Browser zoom, OS display scaling and the missing SF Pro face shift hairlines
   and text heights, so these plays assert colors, weights, structure and
   presence rather than exact px values. */
const styleOf = (element: Element | null) =>
  element ? element.ownerDocument.defaultView?.getComputedStyle(element) : undefined;

const NAVIGATION_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2405-2512";

/* Nothing in this part is interactive, in any variant, so every play asserts
   the same absence: Figma defines no button, link, field or focus stop. */
const INTERACTIVE = 'button, a[href], input, [tabindex]:not([tabindex="-1"])';

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: NAVIGATION_FIGMA_URL },
  },
  args: {
    type: "main",
    anywhereLabel: "Anywhere",
    anyWeekLabel: "Any week",
    addGuestsLabel: "Add guests",
    hostLabel: "Become a Host",
  },
  argTypes: {
    type: { control: "inline-radio", options: ["main", "stays", "expanded"] },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Figma 2405:2513 — Type= Main Navigation, 1440×81. The logo is a PNG in Figma,
 * so it is consumer-supplied through `logoSrc` and this story draws none rather
 * than substituting a placeholder.
 */
export const MainNavigation: Story = {
  parameters: { layout: "fullscreen" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    /* Figma's half-transparent white root renders as the approved opaque token. */
    await expect(styleOf(root)?.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(styleOf(root)?.borderTopColor).toBe("rgb(221, 221, 221)");
    await expect(root.querySelector(".ds-navigation__logo")).toBeNull();

    const pill = root.querySelector(".ds-navigation__pill");
    await expect(styleOf(pill)?.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(styleOf(pill)?.borderTopColor).toBe("rgb(235, 235, 235)");
    /* The pill's hairline drop shadow is omitted: no token can hold it. */
    await expect(styleOf(pill)?.boxShadow).toBe("none");

    const labels = root.querySelectorAll(".ds-navigation__label");
    await expect(labels).toHaveLength(3);
    await expect(styleOf(labels[0] ?? null)?.fontSize).toBe("13px");
    await expect(styleOf(labels[0] ?? null)?.fontWeight).toBe("600");
    await expect(styleOf(labels[0] ?? null)?.color).toBe("rgb(34, 34, 34)");
    /* Only the third label is muted, at the regular weight. */
    await expect(styleOf(labels[2] ?? null)?.fontWeight).toBe("400");
    await expect(styleOf(labels[2] ?? null)?.color).toBe("rgb(94, 94, 94)");

    await expect(root.querySelectorAll(".ds-navigation__rule")).toHaveLength(2);
    await expect(styleOf(root.querySelector(".ds-navigation__rule"))?.backgroundColor).toBe(
      "rgb(235, 235, 235)",
    );

    await expect(styleOf(root.querySelector(".ds-navigation__search-disc"))?.fill).toBe(
      "rgb(255, 56, 92)",
    );
    await expect(styleOf(root.querySelector(".ds-navigation__search-glyph"))?.stroke).toBe(
      "rgb(255, 255, 255)",
    );

    await expect(root).toHaveTextContent("Become a Host");
    const host = root.querySelector(".ds-navigation__host");
    await expect(styleOf(host)?.fontSize).toBe("14px");
    await expect(styleOf(host)?.fontWeight).toBe("600");
    /* Three globe shapes and three menu lines, all in the text color. */
    await expect(root.querySelectorAll(".ds-navigation__stroke")).toHaveLength(6);
    await expect(styleOf(root.querySelector(".ds-navigation__globe .ds-navigation__stroke"))?.stroke).toBe(
      "rgb(34, 34, 34)",
    );
    await expect(styleOf(root.querySelector(".ds-navigation__menu .ds-navigation__stroke"))?.stroke).toBe(
      "rgb(34, 34, 34)",
    );

    /* The avatar disc is a reconstruction, because its base asset failed to
       fetch; it carries the fetched white silhouette and the pink dot. */
    const avatar = root.querySelector(".ds-navigation__avatar");
    await expect(styleOf(avatar)?.backgroundColor).toBe("rgb(221, 221, 221)");
    await expect(styleOf(avatar)?.overflow).toBe("hidden");
    await expect(root.querySelector(".ds-navigation__avatar-img")).toBeNull();
    await expect(styleOf(root.querySelector(".ds-navigation__figure"))?.fill).toBe(
      "rgb(255, 255, 255)",
    );
    await expect(styleOf(root.querySelector(".ds-navigation__dot-disc"))?.fill).toBe(
      "rgb(255, 56, 92)",
    );
    await expect(styleOf(root.querySelector(".ds-navigation__dot-disc"))?.stroke).toBe(
      "rgb(255, 255, 255)",
    );

    await expect(root.querySelectorAll(INTERACTIVE)).toHaveLength(0);
  },
};

/**
 * Figma 2405:2517 — Type= Stays Navigation, 352×48. Here the root itself is the
 * search pill, with no logo and no login cluster.
 */
export const StaysNavigation: Story = {
  args: { type: "stays" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    await expect(styleOf(root)?.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(styleOf(root)?.borderTopColor).toBe("rgb(235, 235, 235)");
    await expect(styleOf(root)?.borderRadius).toBe("9999px");
    await expect(styleOf(root)?.boxShadow).toBe("none");

    await expect(root.querySelectorAll(".ds-navigation__label")).toHaveLength(3);
    await expect(root.querySelectorAll(".ds-navigation__rule")).toHaveLength(2);
    await expect(styleOf(root.querySelector(".ds-navigation__search-disc"))?.fill).toBe(
      "rgb(255, 56, 92)",
    );

    /* The Main-only clusters and the Expanded cells are genuinely absent. */
    await expect(root.querySelector(".ds-navigation__logo")).toBeNull();
    await expect(root.querySelector(".ds-navigation__pill")).toBeNull();
    await expect(root.querySelector(".ds-navigation__login")).toBeNull();
    await expect(root.querySelector(".ds-navigation__cell")).toBeNull();
    await expect(root.querySelectorAll(INTERACTIVE)).toHaveLength(0);
  },
};

/** Figma 2405:2528 — Type= Expanded Stays Navigation, 743×63, four cells. */
export const ExpandedStaysNavigation: Story = {
  args: {
    type: "expanded",
    fields: [
      { label: "Where", value: "Search destinations" },
      { label: "Check-in", value: "Add dates" },
      { label: "Check-out", value: "Add dates" },
      { label: "Who", value: "Add guests" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    await expect(styleOf(root)?.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(styleOf(root)?.borderTopColor).toBe("rgb(211, 211, 211)");
    await expect(styleOf(root)?.borderRadius).toBe("9999px");

    const cells = root.querySelectorAll(".ds-navigation__cell");
    await expect(cells).toHaveLength(4);
    await expect(styleOf(cells[0] ?? null)?.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(root).toHaveTextContent("Search destinations");

    const label = root.querySelector(".ds-navigation__cell-label");
    await expect(styleOf(label)?.fontSize).toBe("12px");
    await expect(styleOf(label)?.fontWeight).toBe("600");
    await expect(styleOf(label)?.color).toBe("rgb(34, 34, 34)");
    const value = root.querySelector(".ds-navigation__cell-value");
    await expect(styleOf(value)?.fontSize).toBe("14px");
    await expect(styleOf(value)?.fontWeight).toBe("400");
    await expect(styleOf(value)?.color).toBe("rgb(113, 113, 113)");

    /* Three rules separate the four cells, in this variant's own border color. */
    await expect(root.querySelectorAll(".ds-navigation__cell-rule")).toHaveLength(3);
    await expect(styleOf(root.querySelector(".ds-navigation__cell-rule"))?.backgroundColor).toBe(
      "rgb(211, 211, 211)",
    );

    /* The larger search button, and none of the Main-only clusters. */
    const search = root.querySelector(".ds-navigation__search--large");
    await expect(styleOf(search)?.width).toBe("48px");
    await expect(styleOf(root.querySelector(".ds-navigation__search-disc"))?.fill).toBe(
      "rgb(255, 56, 92)",
    );
    await expect(root.querySelector(".ds-navigation__login")).toBeNull();
    await expect(root.querySelector(".ds-navigation__pill")).toBeNull();
    await expect(root.querySelector(".ds-navigation__rule")).toBeNull();
    await expect(root.querySelectorAll(INTERACTIVE)).toHaveLength(0);
  },
};
