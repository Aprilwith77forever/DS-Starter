/* @ds-generated dae051d58547f532 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Accordion (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Accordion } from "./Accordion";

/* Browser zoom and OS display scaling snap hairlines to whole device pixels, so
   exact px equality is fragile on a scaled display. These plays assert colors,
   attributes, transforms and presence instead, none of which depend on scale. */
const styleOf = (element: Element | null) =>
  element ? element.ownerDocument.defaultView?.getComputedStyle(element) : undefined;

const ACCORDION_FIGMA_URL =
  "https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=208-3237";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { items: [{"id":"a","title":"What are the three tiers?","content":"Hexcode → Primitive → Semantic. Developers use Semantic only."},{"id":"b","title":"When a tier is missing","content":"Whatever exists is used; missing tiers are generated."},{"id":"c","title":"How are guesses marked?","content":"Every value carries its source, confidence and reason.","disabled":true}], size: "md", align: "start", disabled: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    align: { control: "inline-radio", options: ["start", "end"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sm: Story = {
  args: { size: "sm" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-accordion")).toBeInTheDocument();
  },
};

export const Md: Story = {
  args: { size: "md" },
};

export const Lg: Story = {
  args: { size: "lg" },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-accordion");
    const triggers = [...root.querySelectorAll<HTMLButtonElement>(".ds-accordion__trigger")];
    await expect(triggers.length).toBeGreaterThan(0);
    await expect(triggers.every((trigger) => trigger.disabled)).toBe(true);
  },
};

/** Figma 208:3236 — State=Open, 628×242. */
export const Open: Story = {
  args: { align: "end", defaultOpen: ["a"], onClick: fn() },
  parameters: { design: { type: "figma", url: ACCORDION_FIGMA_URL } },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-accordion");
    const trigger = root.querySelector(".ds-accordion__trigger");
    await expect(trigger).not.toBeNull();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    /* Figma draws the identical downward chevron in both states, so nothing rotates. */
    await expect(styleOf(root.querySelector(".ds-accordion__chevron"))?.transform).toBe("none");
    /* The open state really is the part's own state: a click closes it. */
    await userEvent.click(trigger as HTMLButtonElement);
    await expect(args.onClick).toHaveBeenCalled();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

/** Figma 208:3235 — State=Closed, 628×50. */
export const Closed: Story = {
  args: { align: "end" },
  parameters: { design: { type: "figma", url: ACCORDION_FIGMA_URL } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-accordion");
    const trigger = root.querySelector(".ds-accordion__trigger");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(styleOf(root.querySelector(".ds-accordion__chevron"))?.transform).toBe("none");
    await expect(styleOf(root.querySelector(".ds-accordion__panel"))?.display).toBe("none");
  },
};

/** Every Figma variant side by side, to compare with Figma — Size × Align. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["sm","md","lg"] as const).map((size) => (
        <div key={size} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["start","end"] as const).map((align) => (
            <Accordion key={align} {...args} size={size} align={align} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, expanded)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
