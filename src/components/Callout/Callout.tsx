import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Callout.css";

export type CalloutType = "highlight" | "cancelation";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Property 1. */
  type?: CalloutType;
  /** Figma 145:1889 — the semibold lead of the highlight paragraph. */
  lead?: string;
  /** Figma 145:1889 — the regular remainder of the highlight paragraph. */
  body?: string;
  /** Figma 232:2131 — the cancelation heading. */
  heading?: string;
  /** Figma 232:2135 — the cancelation status word, drawn in the danger color. */
  status?: string;
  /** Figma 232:2137 — the listing name. */
  name?: string;
  /** Figma 232:2138 — the reservation code line. */
  code?: string;
  /** Photo for the cancelation placeholder. Without it the flat block shows. */
  imageSrc?: string;
  /** Alternative text for `imageSrc`. Empty means the photo is decorative. */
  imageAlt?: string;
}

/**
 * An informational callout: a bordered white surface that draws attention to a
 * note or to the state of a reservation. Presentational — Figma defines no
 * interaction for either variant, so there is no callback and nothing focusable.
 */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  {
    className,
    type = "highlight",
    lead,
    body,
    heading,
    status,
    name,
    code,
    imageSrc,
    imageAlt = "",
    ...rest
  },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${type}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      {type === "highlight" ? (
        <>
          <p className="ds-callout__text">
            {lead ? <span className="ds-callout__lead">{lead}</span> : null}
            {lead && body ? " " : null}
            {body ? <span className="ds-callout__body">{body}</span> : null}
          </p>

          <span className="ds-callout__icon">
            <svg
              width="30.8792"
              height="30.3859"
              viewBox="0 0 30.8792 30.3859"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                className="ds-callout__icon-fill"
                d="M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z"
              />
              <mask id="stroke0_2417_72" fill="white">
                <path d="M15.4415 30.3859L0.0664263 9.79045L30.8082 9.79045L15.4415 30.3859Z" />
              </mask>
              <path
                className="ds-callout__icon-stroke"
                d="M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z"
                strokeWidth="2.38321"
                mask="url(#stroke0_2417_72)"
              />
              <path
                className="ds-callout__icon-stroke"
                d="M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13"
                strokeWidth="1.1916"
              />
              <path
                className="ds-callout__icon-stroke"
                d="M8.77777 0.782981L15.4484 29.542L22.1054 0.782981"
                strokeWidth="1.1916"
              />
            </svg>
          </span>
        </>
      ) : (
        <>
          {heading ? <p className="ds-callout__heading">{heading}</p> : null}

          <div className="ds-callout__row">
            <div className="ds-callout__photo">
              {imageSrc ? (
                <img className="ds-callout__img" src={imageSrc} alt={imageAlt} />
              ) : null}
            </div>

            <div className="ds-callout__facts">
              {status ? <p className="ds-callout__status">{status}</p> : null}
              <div className="ds-callout__lines">
                {name ? <p className="ds-callout__name">{name}</p> : null}
                {code ? <p className="ds-callout__code">{code}</p> : null}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
});
