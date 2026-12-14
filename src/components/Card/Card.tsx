import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import "./Card.css";

/** Figma `Card type`. Only the Default Card is implemented; the other five types
    are recorded as out of scope in docs/plans/components/Card.md. */
export type CardType = "default" | "sleep" | "reservation";

/** One fee row of the Reservation Card, Figma nodes 238:2386 to 238:2394. */
export interface CardLineItem {
  label: string;
  amount: string;
  /** `"success"` draws the amount in the success color, as the discount row does. */
  tone?: "success";
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Card type. Omit it to keep the generic surface. */
  type?: CardType;
  /** Figma 238:2500 — the listing location line. */
  title?: string;
  /** Figma 238:2501 and 238:2502 — the lines under the title. */
  metaLines?: string[];
  /** Figma 238:2504 and 238:2401 — the price figure, drawn semibold. */
  price?: string;
  /** Figma 238:2504 and 238:2402 — the word after the price figure. */
  priceUnit?: string;
  /** Figma 238:2507 and 238:2406 — the rating; the star is drawn only when it is given. */
  rating?: string;
  /** Photo for the media area. Without it the flat Figma placeholder shows. */
  imageSrc?: string;
  /** Alternative text for `imageSrc`. Empty means the photo is decorative. */
  imageAlt?: string;
  /**
   * Makes the whole Default Card one real link to this address. `type="default"`
   * only. Do not pass it together with `onHeartToggle`, which would nest a
   * button inside an anchor.
   */
  href?: string;
  /**
   * Renders the Default Card at this pixel width, scaling everything inside it
   * by the same ratio — media, type, heart, rating, paddings and gaps.
   * `type="default"` only. Without it the card is the Figma-exact 303 wide.
   */
  width?: number;
  /**
   * Makes the heart a real button that toggles its own filled look and reports
   * each click. `type="default"` only, the one variant Figma draws a heart in.
   * The saved flag starts unsaved on every mount, so a reload clears it, and it
   * lives in the part: a consumer that must not combine this with `href`, which
   * would nest a button inside an anchor.
   */
  onHeartToggle?: () => void;
  /** Accessible name of the heart button. It is never rendered. */
  heartLabel?: string;
  /** Figma 238:2397 — the struck-through original price. */
  priceOriginal?: string;
  /** Figma 238:2408 — the review count beside the rating. */
  reviewCount?: string;
  /** Figma 238:2414 — the check-in cell label. */
  checkInLabel?: string;
  /** Figma 238:2411 — the check-in cell value. */
  checkIn?: string;
  /** Figma 238:2415 — the checkout cell label. */
  checkOutLabel?: string;
  /** Figma 238:2412 — the checkout cell value. */
  checkOut?: string;
  /** Figma 238:2413 — the guests cell label. */
  guestsLabel?: string;
  /** Figma 238:2410 — the guests cell value. */
  guests?: string;
  /** Figma I238:2418;72:1397 — the Reserve block label. */
  reserveLabel?: string;
  /**
   * Makes the Reserve block a real button and reports its clicks.
   * `type="reservation"` only. The part holds nothing — the consumer decides
   * what a click means and passes the resulting copy back through `note`.
   */
  onReserveClick?: () => void;
  /** Figma 238:2385 — the centred note under the Reserve block. */
  note?: string;
  /** Figma 238:2386 to 238:2394 — the fee rows. */
  lineItems?: CardLineItem[];
  /** Figma 238:2390 — the total row label. */
  totalLabel?: string;
  /** Figma 238:2395 — the total row amount. */
  total?: string;
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    className,
    children,
    type,
    title,
    metaLines = [],
    price,
    priceUnit = "night",
    rating,
    imageSrc,
    imageAlt = "",
    href,
    width,
    onHeartToggle,
    heartLabel = "Save this stay",
    priceOriginal,
    reviewCount,
    checkInLabel,
    checkIn,
    checkOutLabel,
    checkOut,
    guestsLabel,
    guests,
    reserveLabel,
    onReserveClick,
    note,
    lineItems = [],
    totalLabel,
    total,
    ...rest
  },
  ref,
) {
  /* The heart's saved flag lives here rather than in the consumer: it starts
     unsaved on every mount, so a reload clears it, and each click flips it.
     Declared before any branch returns, so all four variants call it alike. */
  const [heartSaved, setHeartSaved] = useState(false);

  const classes = ["ds-card", type && `ds-card--${type}`, className]
    .filter(Boolean)
    .join(" ");

  if (type === "reservation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__summary">
          <div className="ds-card__pricehead">
            {priceOriginal ? (
              <span className="ds-card__price-original">
                {priceOriginal}
                <svg
                  className="ds-card__strike"
                  viewBox="0 0 57 2"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <line y1="1" x2="57" y2="1" strokeWidth="2" stroke="currentColor" />
                </svg>
              </span>
            ) : null}
            {price ? <span className="ds-card__price-current">{price}</span> : null}
            {priceUnit ? <span className="ds-card__price-unit">{priceUnit}</span> : null}
          </div>

          <div className="ds-card__reviews">
            {rating ? (
              <span className="ds-card__rating">
                <span className="ds-card__star">
                  <svg
                    viewBox="0 0 13.9913 13.3556"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                {rating}
              </span>
            ) : null}
            {reviewCount ? (
              <>
                <svg
                  className="ds-card__dot"
                  viewBox="0 0 2 2"
                  aria-hidden="true"
                  focusable="false"
                >
                  <circle cx="1" cy="1" r="1" fill="currentColor" />
                </svg>
                <span className="ds-card__reviews-count">{reviewCount}</span>
              </>
            ) : null}
          </div>
        </div>

        <div className="ds-card__booking">
          <div className="ds-card__booking-row">
            <div className="ds-card__cell ds-card__cell-left">
              <span className="ds-card__cell-label">{checkInLabel}</span>
              <span className="ds-card__cell-value">{checkIn}</span>
            </div>
            <div className="ds-card__cell ds-card__cell-right">
              <span className="ds-card__cell-label">{checkOutLabel}</span>
              <span className="ds-card__cell-value">{checkOut}</span>
            </div>
          </div>

          <div className="ds-card__cell ds-card__cell-guests">
            <svg
              className="ds-card__guests-outline"
              viewBox="0 0 325 56"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <mask id="stroke0_2405_2428" fill="white">
                <path d="M0 0H325V44C325 50.6274 319.627 56 313 56H12C5.37257 56 0 50.6274 0 44V0Z" />
              </mask>
              <path
                d="M0 0H325V44C325 50.6274 319.627 56 313 56H12C5.37257 56 0 50.6274 0 44V0Z"
                fill="none"
                strokeWidth="2"
                stroke="currentColor"
                mask="url(#stroke0_2405_2428)"
              />
            </svg>
            <span className="ds-card__cell-label">{guestsLabel}</span>
            <span className="ds-card__cell-value">{guests}</span>
          </div>
        </div>

        {onReserveClick ? (
          <button
            type="button"
            className="ds-card__reserve ds-card__reserve-button"
            onClick={onReserveClick}
          >
            <span>{reserveLabel}</span>
          </button>
        ) : (
          <div className="ds-card__reserve">
            <span>{reserveLabel}</span>
          </div>
        )}

        {note ? <p className="ds-card__note">{note}</p> : null}

        {lineItems.length ? (
          <div className="ds-card__lines">
            {lineItems.map((item, index) => (
              <div className="ds-card__line" key={`${index}-${item.label}`}>
                <span className="ds-card__line-label">{item.label}</span>
                <span
                  className={[
                    "ds-card__line-amount",
                    item.tone === "success" ? "ds-card__line-amount-success" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {item.amount}
                </span>
              </div>
            ))}
          </div>
        ) : null}

        <svg
          className="ds-card__divider"
          viewBox="0 0 325 1"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <line y1="0.5" x2="325" y2="0.5" stroke="currentColor" />
        </svg>

        <div className="ds-card__total">
          <span className="ds-card__total-label">{totalLabel}</span>
          <span className="ds-card__total-amount">{total}</span>
        </div>
      </div>
    );
  }

  if (type === "sleep") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__media">
          {imageSrc ? (
            <img className="ds-card__photo" src={imageSrc} alt={imageAlt} />
          ) : null}
        </div>

        <div className="ds-card__info">
          {title ? <p className="ds-card__title">{title}</p> : null}
          {metaLines.map((line, index) => (
            <p className="ds-card__meta" key={`${index}-${line}`}>
              {line}
            </p>
          ))}
        </div>
      </div>
    );
  }

  if (type === "default") {
    /* The Default Card's own width, which is `.ds-card--default`'s
       calc(var(--spacing) * 75.75) with --spacing at 4px. `width` is a ratio
       against it, so if that CSS value ever moves this must move with it —
       DefaultCardScaled fails if the two disagree. */
    const DEFAULT_WIDTH = 303;

    /* `zoom` scales the used size and the layout box together, so the card's
       grid track, its gutters and the row height all follow the ratio. With no
       width asked for there is no style attribute at all, which keeps the
       unscaled DOM byte-identical to the reviewed one. */
    const scaledStyle =
      width === undefined ? undefined : { zoom: width / DEFAULT_WIDTH };

    const heartClasses = ["ds-card__heart", heartSaved && "ds-card__heart--saved"]
      .filter(Boolean)
      .join(" ");

    /* Figma asset 584f1590 (24×24). The unsaved look keeps the source's own 30
       percent attribute; the saved state overrides it from CSS, which outranks
       a presentation attribute, so this markup is the same in both states. */
    const heartIcon = (className: string) => (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
          fill="currentColor"
          fillOpacity="0.3"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );

    /* One body, two roots: with `href` the card itself is the link, so it keeps
       the same classes and the same box and no wrapper is involved. CardProps
       still extends HTMLAttributes<HTMLDivElement>, so the anchor branch widens
       its ref and native attributes the way Tile's own <a> branch does. */
    const body = (
      <>
        <div className="ds-card__media">
          {imageSrc ? (
            <img className="ds-card__photo" src={imageSrc} alt={imageAlt} />
          ) : null}

          {onHeartToggle ? (
            <button
              type="button"
              className={`${heartClasses} ds-card__heart-toggle`}
              aria-pressed={heartSaved}
              aria-label={heartLabel}
              onClick={() => {
                setHeartSaved((previous) => !previous);
                onHeartToggle?.();
              }}
            >
              {heartIcon("ds-card__heart-icon")}
            </button>
          ) : (
            heartIcon(heartClasses)
          )}

          <svg
            className="ds-card__dots"
            viewBox="0 0 49 6"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="3" cy="3" r="3" />
            <circle cx="14" cy="3" r="3" />
            <circle cx="25" cy="3" r="3" />
            <circle cx="36" cy="3" r="3" />
            <circle cx="47" cy="3" r="2" />
          </svg>
        </div>

        <div className="ds-card__body">
          <div className="ds-card__details">
            <div className="ds-card__info">
              {title ? <p className="ds-card__title">{title}</p> : null}
              {metaLines.map((line, index) => (
                <p className="ds-card__meta" key={`${index}-${line}`}>
                  {line}
                </p>
              ))}
            </div>

            {price ? (
              <p className="ds-card__price">
                <span className="ds-card__price-figure">{price}</span>
                {` ${priceUnit}`}
              </p>
            ) : null}
          </div>

          {rating ? (
            <div className="ds-card__rating">
              <span className="ds-card__star">
                <svg
                  viewBox="0 0 13.9913 13.3556"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              {rating}
            </div>
          ) : null}
        </div>
      </>
    );

    return href ? (
      <a
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        className={`${classes} ds-card--link`}
        data-testid="ds-card"
        style={scaledStyle}
        {...(rest as HTMLAttributes<HTMLElement>)}
      >
        {body}
      </a>
    ) : (
      <div ref={ref} className={classes} data-testid="ds-card" style={scaledStyle} {...rest}>
        {body}
      </div>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {children}
    </div>
  );
});
