"use client";

import { useState } from "react";

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
}

const REVIEWS_BY_PRODUCT: Record<string, Review[]> = {
  "wave-runner": [
    {
      id: "wr-1",
      author: "Aarav K.",
      rating: 5,
      date: "2 weeks ago",
      title: "Lightest daily trainer I have owned",
      body: "Put 80 km on these in the first month. The knit upper breathes well in warm weather and the foam still feels snappy.",
    },
    {
      id: "wr-2",
      author: "Maya R.",
      rating: 5,
      date: "1 month ago",
      title: "Zero break-in needed",
      body: "Took them straight out of the box for a 10K. True to size with a locked-in heel.",
    },
    {
      id: "wr-3",
      author: "Devon T.",
      rating: 4,
      date: "2 months ago",
      title: "Great cushion, slightly narrow toe box",
      body: "Really comfortable midsole for long miles. If you have wide feet, consider going half a size up.",
    },
  ],
  "pulse-buds": [
    {
      id: "pb-1",
      author: "Nadia S.",
      rating: 5,
      date: "1 week ago",
      title: "Clean bass without muddying vocals",
      body: "ANC cuts out train noise effortlessly and the USB-C case easily lasts me through a full work week.",
    },
    {
      id: "pb-2",
      author: "Chris P.",
      rating: 4,
      date: "3 weeks ago",
      title: "Solid fit for workouts",
      body: "Stays put during intervals and handles sweat with no issues. Battery hits right around the 8-hour mark.",
    },
    {
      id: "pb-3",
      author: "Elena M.",
      rating: 5,
      date: "1 month ago",
      title: "Punches way above its price",
      body: "Fast pairing, crisp call quality, and compact enough to forget in a jacket pocket.",
    },
  ],
};

/** Computes rating distribution counts from 5 stars down to 1 star. */
function getRatingBreakdown(reviews: Review[]) {
  return [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => r.rating === stars).length;
    const pct = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0;
    return { stars, count, pct };
  });
}

/** Lazy-loaded customer reviews panel with rating breakdown and filter controls. */
export default function Reviews({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [minStars, setMinStars] = useState<number>(0);
  const reviews = REVIEWS_BY_PRODUCT[productId] ?? [];
  const average =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : "0.0";
  const breakdown = getRatingBreakdown(reviews);
  const visible = minStars > 0 ? reviews.filter((r) => r.rating === minStars) : reviews;

  return (
    <section className="reviews" aria-labelledby="reviews-heading">
      <div className="reviews-head">
        <div>
          <h2 id="reviews-heading" className="reviews-title">
            Customer reviews
          </h2>
          <p className="reviews-sub">
            {average} out of 5 based on {reviews.length} verified {productName} reviews
          </p>
        </div>

        <div className="reviews-filters" role="group" aria-label="Filter reviews by rating">
          <button
            type="button"
            className={`filter-btn ${minStars === 0 ? "is-active" : ""}`}
            onClick={() => setMinStars(0)}
          >
            All ({reviews.length})
          </button>
          {[5, 4].map((stars) => (
            <button
              key={stars}
              type="button"
              className={`filter-btn ${minStars === stars ? "is-active" : ""}`}
              onClick={() => setMinStars(stars)}
            >
              {stars}★
            </button>
          ))}
        </div>
      </div>

      <div className="reviews-chart" aria-label="Rating breakdown">
        {breakdown.map(({ stars, count, pct }) => (
          <div key={stars} className="chart-row">
            <span className="chart-label">{stars}★</span>
            <div className="chart-track">
              <div className="chart-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="chart-count">{count}</span>
          </div>
        ))}
      </div>

      <ul className="reviews-list">
        {visible.map((review) => (
          <li key={review.id} className="review-item">
            <div className="review-meta">
              <strong className="review-author">{review.author}</strong>
              <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </span>
              <span className="review-date">{review.date}</span>
            </div>
            <h3 className="review-heading">{review.title}</h3>
            <p className="review-body">{review.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
