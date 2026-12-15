import { Fragment, forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Navigation.css";

export type NavigationType = "main" | "stays" | "expanded";

/** The id a search cell reports through `onSearchChange`. */
export type NavigationSearchField =
  | "destination"
  | "dates"
  | "checkin"
  | "checkout"
  | "guests";

/** An Expanded cell reports its own `field`, or this by position. */
const CELL_FIELDS = [
  "destination",
  "checkin",
  "checkout",
  "guests",
] as const satisfies readonly NavigationSearchField[];

/** One labelled cell of the Expanded bar, Figma 2405:2529 to 2405:2541. */
export interface NavigationField {
  label: string;
  value: string;
  /** The id this cell reports. Without it, the cell's position decides. */
  field?: NavigationSearchField;
}

export interface NavigationProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Type */
  type?: NavigationType;
  /**
   * Figma 2405:2516. The logo is a PNG in Figma, so it cannot be copied as SVG
   * paths and the consumer supplies it. Without it no logo renders.
   */
  logoSrc?: string;
  /** Alternative text for `logoSrc`. Defaults to the part name. */
  logoAlt?: string;
  /** Figma I2405:2514;27:9202 — the pill's first label. */
  anywhereLabel?: string;
  /** Figma I2405:2514;27:9204 — the pill's second label. */
  anyWeekLabel?: string;
  /** Figma I2405:2514;27:9206 — the pill's third label, drawn muted. */
  addGuestsLabel?: string;
  /** Figma I2405:2515;8:187 — the text left of the account pill. */
  hostLabel?: string;
  /** Photo for the account avatar. Without it the reconstructed disc shows. */
  avatarSrc?: string;
  /** Alternative text for `avatarSrc`. Empty means the photo is decorative. */
  avatarAlt?: string;
  /** The Expanded bar's cells, one per entry. */
  fields?: NavigationField[];
  /**
   * Makes the search cells real text fields. Each keystroke reports the cell's
   * id and its new text; the part stores nothing, so the consumer holds it.
   */
  onSearchChange?: (field: NavigationSearchField, value: string) => void;
  /** Main only: makes the avatar a real button and reports its clicks. */
  onAvatarClick?: () => void;
  /** Accessible name of the avatar button. It is never rendered. */
  avatarLabel?: string;
  /** Main only: makes the hamburger a real button and reports its clicks. */
  onMenuToggle?: () => void;
  /** Accessible name of the hamburger button. It is never rendered. */
  menuLabel?: string;
  /** Whether the consumer's menu is showing; drives `aria-expanded` only. */
  menuOpen?: boolean;
  /**
   * Main only: paints no surface and no border color, so a photo the consumer
   * places behind the bar shows through it. The border keeps its width, so the
   * bar's height and every layout measurement stay unchanged.
   */
  overlay?: boolean;
  /**
   * Main only: when false, the search pill — the frame the source names
   * "Drop down" — is hidden, and the bar keeps only the logo and login
   * clusters, spread by its existing layout. Stays ignores the prop because
   * the pill is that variant's whole content; Expanded never renders one.
   */
  showSearch?: boolean;
  /**
   * Main only: "translucent" paints no color of its own and shows a
   * half-opacity raised-white haze over whatever the consumer places behind
   * the bar, composing to the source's fifty-percent white. "solid" keeps the
   * reviewed opaque painting, transparent or not as `overlay` decides.
   */
  surface?: "solid" | "translucent";
}

/**
 * A site-level bar in three Figma variants: the full Main bar, the search pill
 * on its own, and the Expanded segmented search bar.
 *
 * Figma defines no interaction for any variant, so a bar that is passed no
 * callback is presentational: no button, no field, nothing focusable. Each
 * callback turns only its own control into the real element — `onSearchChange`
 * the search cells, `onAvatarClick` the avatar, `onMenuToggle` the hamburger —
 * and the consumer keeps the state. The menu itself belongs to the consumer:
 * this part renders no menu items.
 */
export const Navigation = forwardRef<HTMLDivElement, NavigationProps>(function Navigation(
  {
    className,
    type = "main",
    logoSrc,
    logoAlt = "Navigation",
    anywhereLabel,
    anyWeekLabel,
    addGuestsLabel,
    hostLabel,
    avatarSrc,
    avatarAlt = "",
    fields = [],
    onSearchChange,
    onAvatarClick,
    avatarLabel = "Account",
    onMenuToggle,
    menuLabel = "Menu",
    menuOpen = false,
    overlay = false,
    showSearch = true,
    surface = "solid",
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-navigation",
    `ds-navigation--${type}`,
    type === "main" && overlay ? "ds-navigation--overlay" : null,
    type === "main" && !showSearch ? "ds-navigation--hide-search" : null,
    type === "main" && surface === "translucent"
      ? "ds-navigation--surface-translucent"
      : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const editable = Boolean(onSearchChange);

  /* The two vertical rules sit between labels, so a label that is not supplied
     takes its rule with it instead of leaving a stray separator. An editable
     cell stays as long as its consumer supplied it, so emptying it does not
     remove the field the guest is typing into. */
  const pillCells: {
    key: string;
    field: NavigationSearchField;
    text?: string;
    muted: boolean;
  }[] = [
    { key: "anywhere", field: "destination", text: anywhereLabel, muted: false },
    { key: "anyweek", field: "dates", text: anyWeekLabel, muted: false },
    { key: "guests", field: "guests", text: addGuestsLabel, muted: true },
  ];
  const pillLabels = pillCells.filter((label) =>
    editable ? label.text !== undefined : Boolean(label.text),
  );

  const pill = (
    <>
      <span className="ds-navigation__fields">
        {pillLabels.map((label, index) => (
          <Fragment key={label.key}>
            {index > 0 ? <span className="ds-navigation__rule" /> : null}
            {editable ? (
              <input
                type="text"
                className={`${
                  label.muted
                    ? "ds-navigation__label ds-navigation__label--muted"
                    : "ds-navigation__label"
                } ds-navigation__input`}
                value={label.text ?? ""}
                placeholder={label.text ?? ""}
                size={Math.max((label.text ?? "").length, 1)}
                onChange={(event) => onSearchChange?.(label.field, event.target.value)}
              />
            ) : (
              <span
                className={
                  label.muted
                    ? "ds-navigation__label ds-navigation__label--muted"
                    : "ds-navigation__label"
                }
              >
                {label.text}
              </span>
            )}
          </Fragment>
        ))}
      </span>

      {/* Figma asset ae77ff1a (32×32): pink disc, white magnifier. */}
      <span className="ds-navigation__search">
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <circle className="ds-navigation__search-disc" cx="16" cy="16" r="16" />
          <circle className="ds-navigation__search-glyph" cx="15" cy="15" r="4" strokeWidth="2" />
          <line
            className="ds-navigation__search-glyph"
            x1="21.2929"
            y1="21.7071"
            x2="17.0503"
            y2="17.4645"
            strokeWidth="2"
          />
        </svg>
      </span>
    </>
  );

  /* Figma asset e461e6a9 (14×9.5): three lines at 1.5. */
  const menuIcon = (
    <svg viewBox="0 0 14 9.5" aria-hidden="true" focusable="false">
      <line
        className="ds-navigation__stroke"
        x1="6.55671e-08"
        y1="0.75"
        x2="14"
        y2="0.750001"
        strokeWidth="1.5"
      />
      <line
        className="ds-navigation__stroke"
        x1="6.55671e-08"
        y1="4.75"
        x2="14"
        y2="4.75"
        strokeWidth="1.5"
      />
      <line
        className="ds-navigation__stroke"
        x1="6.55671e-08"
        y1="8.75"
        x2="14"
        y2="8.75"
        strokeWidth="1.5"
      />
    </svg>
  );

  /* The 32×34 slot keeps the notification dot outside the disc, which clips
     its own contents. */
  const accountArt = (
    <>
      <span className="ds-navigation__avatar">
        {avatarSrc ? (
          <img className="ds-navigation__avatar-img" src={avatarSrc} alt={avatarAlt} />
        ) : (
          /* Figma asset deaef816 (22.5×33.75), inset 3.75 left and
             6.56 top of the 30 disc — 12.5% and 21.87%. Figma's mask
             asset d652e8e7 only clips it, which the disc's own
             overflow does. The disc color is a reconstruction: the
             base asset 5cae5529 failed to fetch. */
          <svg viewBox="0 0 22.5 33.75" aria-hidden="true" focusable="false">
            <circle className="ds-navigation__figure" cx="11.25" cy="6.5625" r="6.5625" />
            <circle className="ds-navigation__figure" cx="11.25" cy="22.5" r="11.25" />
          </svg>
        )}
      </span>

      {/* Figma asset b7532e05: a 12×12 dot drawn in a 10×10 box. */}
      <span className="ds-navigation__dot">
        <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <circle className="ds-navigation__dot-disc" cx="6" cy="6" r="5.5" />
        </svg>
      </span>
    </>
  );

  return (
    <div ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      {type === "main" ? (
        <>
          {logoSrc ? (
            <img className="ds-navigation__logo" src={logoSrc} alt={logoAlt} />
          ) : null}

          <span className="ds-navigation__pill">{pill}</span>

          <span className="ds-navigation__login">
            {hostLabel ? <span className="ds-navigation__host">{hostLabel}</span> : null}

            {/* Figma assets a3904f2c, 8d49ec30 and 83791420 placed in one 16×16
                box: the circle and the ellipse both centre on 8,8, and the
                equator's 1.5 inset puts it at 8.25. */}
            <span className="ds-navigation__globe">
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <circle className="ds-navigation__stroke" cx="8" cy="8" r="8" strokeWidth="1.5" />
                <ellipse
                  className="ds-navigation__stroke"
                  cx="8"
                  cy="8"
                  rx="3"
                  ry="8"
                  strokeWidth="1.5"
                />
                <line
                  className="ds-navigation__stroke"
                  x1="0"
                  y1="8.25"
                  x2="16"
                  y2="8.25"
                  strokeWidth="1.5"
                />
              </svg>
            </span>

            <span className="ds-navigation__account">
              {onMenuToggle ? (
                <button
                  type="button"
                  className="ds-navigation__menu ds-navigation__button"
                  aria-label={menuLabel}
                  aria-expanded={menuOpen}
                  onClick={onMenuToggle}
                >
                  {menuIcon}
                </button>
              ) : (
                <span className="ds-navigation__menu">{menuIcon}</span>
              )}

              {onAvatarClick ? (
                <button
                  type="button"
                  className="ds-navigation__avatar-slot ds-navigation__button"
                  aria-label={avatarLabel}
                  onClick={onAvatarClick}
                >
                  {accountArt}
                </button>
              ) : (
                <span className="ds-navigation__avatar-slot">{accountArt}</span>
              )}
            </span>
          </span>
        </>
      ) : null}

      {type === "stays" ? pill : null}

      {type === "expanded" ? (
        <>
          {fields.map((field, index) => (
            <Fragment key={field.label}>
              {index > 0 ? <span className="ds-navigation__cell-rule" /> : null}
              <span
                className={
                  index === 0 || index === fields.length - 1
                    ? "ds-navigation__cell ds-navigation__cell--wide"
                    : "ds-navigation__cell"
                }
              >
                <span className="ds-navigation__cell-label">{field.label}</span>
                {editable ? (
                  /* The cell's own visible label names the field, so the input
                     needs no invented text of its own. */
                  <input
                    type="text"
                    className="ds-navigation__cell-value ds-navigation__input"
                    value={field.value}
                    placeholder={field.value}
                    size={Math.max(field.value.length, 1)}
                    aria-label={field.label}
                    onChange={(event) =>
                      onSearchChange?.(
                        field.field ?? CELL_FIELDS[index] ?? "destination",
                        event.target.value,
                      )
                    }
                  />
                ) : (
                  <span className="ds-navigation__cell-value">{field.value}</span>
                )}
              </span>
            </Fragment>
          ))}

          {/* Figma asset 05887bed (48×48): the same magnifier, scaled up. */}
          <span className="ds-navigation__search ds-navigation__search--large">
            <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
              <circle className="ds-navigation__search-disc" cx="24" cy="24" r="24" />
              <circle
                className="ds-navigation__search-glyph"
                cx="22.5"
                cy="22.5"
                r="5.98611"
                strokeWidth="2.97222"
              />
              <line
                className="ds-navigation__search-glyph"
                x1="31.9492"
                y1="32.5508"
                x2="25.5852"
                y2="26.1869"
                strokeWidth="2.97222"
              />
            </svg>
          </span>
        </>
      ) : null}
    </div>
  );
});
