import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Review.css";

export type ReviewType = "scale" | "review";

/** One labeled score bar of the Review Scale variant, Figma 2429:389 to 2429:429. */
export interface ReviewScale {
  label: string;
  value: number;
}

export interface ReviewProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Review type. */
  type?: ReviewType;
  /** The score rows. The fill width is the value over a maximum of 5. */
  scales?: ReviewScale[];
  /** Figma 2429:528 — the review author. */
  name?: string;
  /** Figma 2429:529 — the review date line. */
  date?: string;
  /** Figma 2429:512 — the rating beside the star. */
  rating?: string;
  /** Figma 2429:530 — the review paragraph. */
  body?: string;
  /** Photo for the avatar. Without it the flat Figma placeholder shows. */
  avatarSrc?: string;
  /** Alternative text for `avatarSrc`. Empty means the photo is decorative. */
  avatarAlt?: string;
}

/** Figma's printed 4.8 fills 100 of a 104 track, which is 4.8 over 5. */
const SCALE_MAX = 5;

/**
 * An informational review display: either a rating breakdown or one written
 * review. Presentational — Figma defines no interaction for either variant, so
 * there is no callback and nothing focusable.
 */
export const Review = forwardRef<HTMLDivElement, ReviewProps>(function Review(
  {
    className,
    type = "scale",
    scales = [],
    name,
    date,
    rating,
    body,
    avatarSrc,
    avatarAlt = "",
    ...rest
  },
  ref,
) {
  const classes = ["ds-review", `ds-review--${type}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-review" {...rest}>
      {type === "scale" ? (
        scales.map((scale) => {
          const ratio = Math.max(0, Math.min(1, scale.value / SCALE_MAX));
          return (
            <div className="ds-review__row" key={scale.label}>
              <span className="ds-review__label">{scale.label}</span>
              <span className="ds-review__track">
                <span
                  className="ds-review__fill"
                  style={{ width: `${ratio * 100}%` }}
                />
              </span>
              <span className="ds-review__value">{scale.value}</span>
            </div>
          );
        })
      ) : (
        <>
          <div className="ds-review__head">
            <div className="ds-review__author">
              <span className="ds-review__avatar">
                {avatarSrc ? (
                  <img className="ds-review__avatar-img" src={avatarSrc} alt={avatarAlt} />
                ) : null}
              </span>
              <span className="ds-review__who">
                {name ? <span className="ds-review__name">{name}</span> : null}
                {date ? <span className="ds-review__date">{date}</span> : null}
              </span>
            </div>

            {rating ? (
              <span className="ds-review__rating">
                <span className="ds-review__star">
                  <svg
                    viewBox="0 0 13.9913 13.3556"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" />
                  </svg>
                </span>
                {rating}
              </span>
            ) : null}
          </div>

          {body ? <p className="ds-review__body">{body}</p> : null}
        </>
      )}
    </div>
  );
});
