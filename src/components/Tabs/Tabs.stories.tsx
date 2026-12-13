/* @ds-generated 7f8139407268b086 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tabs (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tabs } from "./Tabs";

/* Browser zoom and OS display scaling snap hairlines to whole device pixels, so
   these plays assert colors, attributes and focus rather than exact px values. */
const styleOf = (element: Element | null) =>
  element ? element.ownerDocument.defaultView?.getComputedStyle(element) : undefined;

const PILL_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=237-2219";

const pillItems = [
  { id: "dates", label: "Choose dates", content: "Pick exact travel dates." },
  { id: "flexible", label: "I’m flexible", content: "Search across flexible dates." },
];

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { items: [{"id":"overview","label":"Overview","content":"One panel per tab. Use the arrow keys to move between tabs."},{"id":"tokens","label":"Tokens","content":"References semantic tokens only."},{"id":"policy","label":"Policy","content":"Guards G1–G16 check this."}], variant: "line", size: "md", orientation: "horizontal" },
  argTypes: {
    variant: { control: "inline-radio", options: ["line", "contained", "pill"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  args: { variant: "line" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  },
};

export const Contained: Story = {
  args: { variant: "contained" },
};

/** Figma 237:2217 — State=Default: the second pill is the selected one. */
export const Pill: Story = {
  args: { variant: "pill", items: pillItems, defaultTab: "flexible", onTabChange: fn() },
  parameters: { design: { type: "figma", url: PILL_FIGMA_URL } },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-tabs");
    const list = root.querySelector(".ds-tabs__list");
    const tabs = [...root.querySelectorAll<HTMLButtonElement>(".ds-tabs__tab")];
    await expect(tabs).toHaveLength(2);
    await expect(styleOf(list)?.backgroundColor).toBe("rgb(235, 235, 235)");
    await expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
    const selected = styleOf(tabs[1] ?? null);
    await expect(selected?.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(selected?.boxShadow).not.toBe("none");
    await expect(styleOf(tabs[0] ?? null)?.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    /* Selection is real state: clicking the other pill moves it and reports it. */
    await userEvent.click(tabs[0] as HTMLButtonElement);
    await expect(args.onTabChange).toHaveBeenCalledWith("dates");
    await expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
  },
};

/** Figma 237:2218 — State=Focus, reached with a real keyboard tab. */
export const FocusPill: Story = {
  args: { variant: "pill", items: pillItems, defaultTab: "flexible" },
  parameters: { design: { type: "figma", url: PILL_FIGMA_URL } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-tabs");
    const tabs = [...root.querySelectorAll<HTMLButtonElement>(".ds-tabs__tab")];
    /* Roving tabindex: one Tab press enters the list on the selected pill. */
    await userEvent.tab();
    await expect(tabs[1] as HTMLButtonElement).toHaveFocus();
    const focused = styleOf(tabs[1] ?? null);
    await expect(focused?.backgroundColor).toBe("rgb(247, 247, 247)");
    await expect(focused?.borderTopColor).toBe("rgb(34, 34, 34)");
    /* Arrow keys move and select inside the list. */
    await userEvent.keyboard("{ArrowLeft}");
    await expect(tabs[0] as HTMLButtonElement).toHaveFocus();
    await expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
  },
};

/** Every Figma variant side by side, to compare with Figma — Variant × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["line","contained"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["sm","md"] as const).map((size) => (
            <Tabs key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, selected)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
