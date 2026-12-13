import { Fragment, forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Navigation.css";

export type NavigationType = "main" | "stays" | "expanded";

/** One labelled cell of the Expanded bar, Figma 2405:2529 to 2405:2541. */
export interface NavigationField {
  label: string;
  value: string;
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
}

/**
 * A site-level bar in three Figma variants: the full Main bar, the search pill
 * on its own, and the Expanded segmented search bar.
 *
 * Presentational — Figma defines no interaction for any variant, so there is no
 * callback, no href and nothing focusable. Consumers compose Button or Link
 * around it at page level.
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
    ...rest
  },
  ref,
) {
  const classes = ["ds-navigation", `ds-navigation--${type}`, className]
    .filter(Boolean)
    .join(" ");

  /* The two vertical rules sit between labels, so a label that is not supplied
     takes its rule with it instead of leaving a stray separator. */
  const pillLabels = [
    { key: "anywhere", text: anywhereLabel, muted: false },
    { key: "anyweek", text: anyWeekLabel, muted: false },
    { key: "guests", text: addGuestsLabel, muted: true },
  ].filter((label) => Boolean(label.text));

  const pill = (
    <>
      <span className="ds-navigation__fields">
        {pillLabels.map((label, index) => (
          <Fragment key={label.key}>
            {index > 0 ? <span className="ds-navigation__rule" /> : null}
            <span
              className={
                label.muted
                  ? "ds-navigation__label ds-navigation__label--muted"
                  : "ds-navigation__label"
              }
            >
              {label.text}
            </span>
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
              {/* Figma asset e461e6a9 (14×9.5): three lines at 1.5. */}
              <span className="ds-navigation__menu">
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
              </span>

              {/* The 32×34 slot keeps the notification dot outside the disc,
                  which clips its own contents. */}
              <span className="ds-navigation__avatar-slot">
                <span className="ds-navigation__avatar">
                  {avatarSrc ? (
                    <img
                      className="ds-navigation__avatar-img"
                      src={avatarSrc}
                      alt={avatarAlt}
                    />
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
              </span>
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
                <span className="ds-navigation__cell-value">{field.value}</span>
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
