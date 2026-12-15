import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";
import type { NavigationProps, NavigationSearchField } from "./Navigation";

/* Browser zoom, OS display scaling and the missing SF Pro face shift hairlines
   and text heights, so these plays assert colors, weights, structure and
   presence rather than exact px values. */
const styleOf = (element: Element | null) =>
  element ? element.ownerDocument.defaultView?.getComputedStyle(element) : undefined;

const NAVIGATION_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2405-2512";

/* These three stories pass no callback, so the part renders no button, link,
   field or focus stop — Figma defines none, and every play asserts that
   absence. The interactive stories at the end assert the opposite. */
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

/* ── Revision 3: the interactive stories. The part stores nothing, so each
   harness holds the search text the way a page does — without it a field would
   have nowhere to put what the guest types. ── */

function PillHarness({ onSearchChange, ...rest }: NavigationProps) {
  const [text, setText] = useState({
    destination: rest.anywhereLabel ?? "",
    dates: rest.anyWeekLabel ?? "",
    guests: rest.addGuestsLabel ?? "",
  });
  const change = (field: NavigationSearchField, value: string) => {
    if (field === "destination" || field === "dates" || field === "guests") {
      setText((previous) => ({ ...previous, [field]: value }));
    }
    onSearchChange?.(field, value);
  };
  return (
    <Navigation
      {...rest}
      anywhereLabel={text.destination}
      anyWeekLabel={text.dates}
      addGuestsLabel={text.guests}
      onSearchChange={change}
    />
  );
}

function CellsHarness({ onSearchChange, fields = [], ...rest }: NavigationProps) {
  const [values, setValues] = useState<string[]>(() => fields.map((cell) => cell.value));
  const change = (field: NavigationSearchField, value: string) => {
    const index = fields.findIndex((cell) => cell.field === field);
    if (index >= 0) {
      setValues((previous) =>
        previous.map((cell, position) => (position === index ? value : cell)),
      );
    }
    onSearchChange?.(field, value);
  };
  return (
    <Navigation
      {...rest}
      fields={fields.map((cell, index) => ({ ...cell, value: values[index] ?? cell.value }))}
      onSearchChange={change}
    />
  );
}

/**
 * Figma 2405:2513 with every callback a page can pass: the pill's three labels
 * are real text fields, the hamburger and the avatar are real buttons, and the
 * part still renders no menu of its own — the page composes the Drop Down, and
 * `menuOpen` only reports whether it is showing.
 */
export const MainNavigationInteractive: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    onSearchChange: fn(),
    onAvatarClick: fn(),
    onMenuToggle: fn(),
    menuOpen: true,
  },
  render: (args) => <PillHarness {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    const cells = root.querySelectorAll(".ds-navigation__input");
    const menu = root.querySelector(".ds-navigation__menu");
    const avatar = root.querySelector(".ds-navigation__avatar-slot");

    /* The three pill labels became fields and kept the text the page passes. */
    await expect(cells).toHaveLength(3);
    await expect(cells[0]).toHaveValue("Anywhere");
    await expect(cells[2]).toHaveValue("Add guests");

    /* The reviewed typography and colors survive the element change. */
    await expect(styleOf(cells[0] ?? null)?.fontSize).toBe("13px");
    await expect(styleOf(cells[0] ?? null)?.fontWeight).toBe("600");
    await expect(styleOf(cells[0] ?? null)?.color).toBe("rgb(34, 34, 34)");
    await expect(styleOf(cells[2] ?? null)?.fontWeight).toBe("400");
    await expect(styleOf(cells[2] ?? null)?.color).toBe("rgb(94, 94, 94)");
    await expect(styleOf(cells[0] ?? null)?.borderTopWidth).toBe("0px");
    await expect(styleOf(cells[0] ?? null)?.backgroundColor).toBe("rgba(0, 0, 0, 0)");

    /* Tab follows the visual order: three fields, then the two buttons. */
    await userEvent.tab();
    await expect(cells[0]).toHaveFocus();
    await userEvent.tab();
    await expect(cells[1]).toHaveFocus();
    await userEvent.tab();
    await expect(cells[2]).toHaveFocus();
    await userEvent.tab();
    await expect(menu).toHaveFocus();
    await userEvent.tab();
    await expect(avatar).toHaveFocus();

    /* Typing reports the field id and the new text, and the text really moves. */
    await userEvent.clear(cells[0] as HTMLInputElement);
    await userEvent.type(cells[0] as HTMLInputElement, "Ubud");
    await expect(cells[0]).toHaveValue("Ubud");
    await expect(args.onSearchChange).toHaveBeenCalledWith("destination", "Ubud");
    await userEvent.clear(cells[1] as HTMLInputElement);
    await expect(args.onSearchChange).toHaveBeenCalledWith("dates", "");
    await userEvent.clear(cells[2] as HTMLInputElement);
    await userEvent.type(cells[2] as HTMLInputElement, "6 guests");
    await expect(args.onSearchChange).toHaveBeenCalledWith("guests", "6 guests");

    /* The two buttons are named without rendering the name, and fire once. */
    await expect(menu?.tagName).toBe("BUTTON");
    await expect(menu?.getAttribute("aria-label")).toBe("Menu");
    await expect(menu?.getAttribute("aria-expanded")).toBe("true");
    await expect(avatar?.tagName).toBe("BUTTON");
    await expect(avatar?.getAttribute("aria-label")).toBe("Account");
    await expect(styleOf(menu)?.cursor).toBe("pointer");
    await expect(styleOf(menu)?.borderTopWidth).toBe("0px");
    /* The hamburger's strokes stay the text color a button would not inherit. */
    await expect(styleOf(root.querySelector(".ds-navigation__menu .ds-navigation__stroke"))?.stroke).toBe(
      "rgb(34, 34, 34)",
    );
    await userEvent.click(menu as HTMLButtonElement);
    await expect(args.onMenuToggle).toHaveBeenCalledTimes(1);
    await userEvent.click(avatar as HTMLButtonElement);
    await expect(args.onAvatarClick).toHaveBeenCalledTimes(1);

    /* This part renders no menu: no list of items exists inside the bar. */
    await expect(root.querySelector('[role="menu"], [role="listbox"], li')).toBeNull();
  },
};

/**
 * Figma 2405:2528 with typed cells. Each cell names its own field id here, so
 * the play proves the explicit id path; the Main story proves the positional
 * one. The hamburger and the avatar are Main-only, so this variant has no
 * button at all.
 */
export const ExpandedNavigationInteractive: Story = {
  args: {
    type: "expanded",
    fields: [
      { label: "Where", value: "Search destinations", field: "destination" },
      { label: "Check-in", value: "Add dates", field: "checkin" },
      { label: "Check-out", value: "Add dates", field: "checkout" },
      { label: "Who", value: "Add guests", field: "guests" },
    ],
    onSearchChange: fn(),
  },
  render: (args) => <CellsHarness {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    const cells = root.querySelectorAll(".ds-navigation__input");

    await expect(cells).toHaveLength(4);
    await expect(cells[0]).toHaveValue("Search destinations");
    await expect(cells[0]?.getAttribute("aria-label")).toBe("Where");

    /* The reviewed cell typography and color survive the element change. */
    await expect(styleOf(cells[0] ?? null)?.fontSize).toBe("14px");
    await expect(styleOf(cells[0] ?? null)?.fontWeight).toBe("400");
    await expect(styleOf(cells[0] ?? null)?.color).toBe("rgb(113, 113, 113)");
    await expect(styleOf(root.querySelector(".ds-navigation__cell-label"))?.fontSize).toBe("12px");

    await userEvent.clear(cells[1] as HTMLInputElement);
    await userEvent.type(cells[1] as HTMLInputElement, "Dec 18");
    await expect(cells[1]).toHaveValue("Dec 18");
    await expect(args.onSearchChange).toHaveBeenCalledWith("checkin", "Dec 18");
    await userEvent.clear(cells[3] as HTMLInputElement);
    await userEvent.type(cells[3] as HTMLInputElement, "6 guests");
    await expect(args.onSearchChange).toHaveBeenCalledWith("guests", "6 guests");

    /* No button in this variant: the login cluster is Main-only. */
    await expect(root.querySelectorAll("button")).toHaveLength(0);
    await expect(root.querySelector(".ds-navigation__login")).toBeNull();
  },
};

/**
 * Revision 4 — the Main bar with `overlay`: no surface and no border color, so
 * a photo the page places behind the header shows through it. The gradient
 * backdrop stands in for that photo; the play asserts the bar itself paints
 * nothing while its reviewed geometry, pill surface and typography stay put.
 * No callback is passed, so the part still renders no button, link or field.
 */
export const MainNavigationOverlay: Story = {
  args: { overlay: true },
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div style={{ background: "linear-gradient(180deg, #7fb2d9 0%, #3f6b4f 100%)" }}>
      <Navigation {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    await expect(styleOf(root)?.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styleOf(root)?.borderTopColor).toBe("rgba(0, 0, 0, 0)");
    /* The border keeps its width, so the reviewed geometry is unchanged. */
    await expect(styleOf(root)?.borderTopWidth).toBe("1px");
    await expect(styleOf(root)?.paddingLeft).toBe("80px");
    /* The pill keeps its own reviewed surface and the labels their color. */
    await expect(styleOf(root.querySelector(".ds-navigation__pill"))?.backgroundColor).toBe(
      "rgb(255, 255, 255)",
    );
    await expect(styleOf(root.querySelector(".ds-navigation__label"))?.color).toBe(
      "rgb(34, 34, 34)",
    );
    await expect(root.querySelectorAll(INTERACTIVE)).toHaveLength(0);
  },
};

/**
 * Revision 5 — the Main bar over a photo with `showSearch` off and
 * `surface: "translucent"`. The bar itself paints no color, the search pill is
 * hidden, and a generated half-opacity raised-white haze composites over the
 * backdrop, rendering the source's fifty-percent white. No callback is passed,
 * so the bar still contains no button, field or link.
 */
export const MainNavigationTranslucentNoSearch: Story = {
  args: { overlay: true, showSearch: false, surface: "translucent" },
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div style={{ background: "linear-gradient(180deg, #7fb2d9 0%, #3f6b4f 100%)" }}>
      <Navigation {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    /* The bar paints no color of its own; the haze carries the surface. */
    await expect(styleOf(root)?.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styleOf(root)?.borderColor).toBe("rgba(0, 0, 0, 0)");
    const haze = root.ownerDocument.defaultView?.getComputedStyle(root, "::before");
    await expect(haze?.opacity).toBe("0.5");
    await expect(haze?.backgroundColor).toBe("rgb(255, 255, 255)");
    /* The pill is hidden: its box collapses to zero width. */
    const pill = root.querySelector(".ds-navigation__pill");
    await expect(pill?.getBoundingClientRect().width ?? -1).toBe(0);
    /* The reviewed geometry is unchanged: 81 height via padding and border. */
    await expect(styleOf(root)?.paddingLeft).toBe("80px");
    await expect(styleOf(root)?.borderTopWidth).toBe("1px");
    await expect(root.getBoundingClientRect().height).toBe(81);
    await expect(root.querySelectorAll(INTERACTIVE)).toHaveLength(0);
  },
};
