"use client";

import { useRef, useState, useMemo } from "react";
import Image from "next/image";
import { CampaignData } from "./CampaignScroll";

interface MobileCampaignScrollProps {
  campaign: CampaignData;
  index: number;
}

export default function MobileCampaignScroll({ campaign, index }: MobileCampaignScrollProps) {
  const { frames } = campaign;
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const progressLabel = useMemo(() => {
    return `${String(activeIndex + 1).padStart(2, "0")} / ${String(
      frames.length || 1,
    ).padStart(2, "0")}`;
  }, [activeIndex, frames.length]);

  const handleScroll = () => {
    const container = viewportRef.current;
    if (!container) return;

    const scrollLeft = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const pct = maxScroll <= 0 ? 0 : scrollLeft / maxScroll;
    setProgress(pct);

    // Calculate closest card to the viewport horizontal center
    const center = scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    const track = container.firstElementChild;
    if (!track) return;
    
    const cards = track.children;
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i] as HTMLElement;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = i;
      }
    }

    setActiveIndex(closestIndex);
  };

  const handleStep = (direction: -1 | 1) => {
    const container = viewportRef.current;
    if (!container) return;

    const nextIndex = Math.min(Math.max(0, activeIndex + direction), frames.length - 1);
    const track = container.firstElementChild;
    if (!track) return;

    const targetCard = track.children[nextIndex] as HTMLElement;
    if (!targetCard) return;

    container.scrollTo({
      left: targetCard.offsetLeft - (container.clientWidth - targetCard.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  if (frames.length === 0) return null;

  return (
    <section className="mobile-pass-root scroll-mt-20">
      <div className="mobile-pass-shell">
        {/* Intro */}
        <div className="mobile-pass-intro">
          <p className="mobile-pass-kicker">Campaign 0{index + 1}</p>
          <h2 className="mobile-pass-heading">{campaign.title}</h2>
          <p className="mobile-pass-copy">
            Nomad does not present a feed of work. We edit for memory, appetite, and visual authority.
          </p>

          <div className="mobile-pass-rule" aria-hidden="true">
            <span className="mobile-pass-rule-index">{progressLabel}</span>
            <span className="mobile-pass-rule-line">
              <span style={{ transform: `scaleX(${progress || 0.05})` }} />
            </span>
          </div>
        </div>

        {/* Swipe Stage */}
        <div className="mobile-pass-stage">
          <div className="mobile-pass-stage-top">
            <span>Selected frames</span>
            <span>Swipe sideways</span>
          </div>

          <div
            ref={viewportRef}
            onScroll={handleScroll}
            className="mobile-pass-viewport"
          >
            <div className="mobile-pass-track">
              {frames.map((frame, i) => {
                const isActive = i === activeIndex;

                return (
                  <article
                    key={frame._id}
                    className={`mobile-pass-card ${isActive ? "is-active" : ""}`}
                  >
                    {/* Corner marks */}
                    <div className="mobile-card-marks" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="mobile-card-media">
                      {frame.imageUrl && (
                        <>
                          <Image
                            src={frame.imageUrl}
                            alt=""
                            fill
                            className="mobile-card-image-blur"
                            quality={15}
                            aria-hidden="true"
                          />
                          <Image
                            src={frame.imageUrl}
                            alt={frame.title}
                            fill
                            sizes="80vw"
                            className="mobile-card-image"
                            quality={85}
                            priority={i === 0 && index === 0}
                          />
                        </>
                      )}
                      <div className="mobile-card-format">{frame.format}</div>
                    </div>

                    <div className="mobile-card-body">
                      <div className="mobile-card-meta">
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        <span>{frame.category}</span>
                      </div>
                      <h3>{frame.title}</h3>
                      <p>{frame.note}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Current Active Info & controls */}
        <div className="mobile-pass-details-footer">
          <div className="mobile-pass-detail">
            <p className="mobile-pass-detail-label">Selection details</p>
            <h3>{frames[activeIndex]?.title}</h3>
            <p>{frames[activeIndex]?.note}</p>
          </div>

          <div className="mobile-pass-controls">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={activeIndex === 0}
              aria-label="Previous frame"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={activeIndex === frames.length - 1}
              aria-label="Next frame"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .mobile-pass-root {
          position: relative;
          background:
            radial-gradient(
              circle at top center,
              rgba(153, 27, 31, 0.08),
              transparent 35%
            ),
            linear-gradient(180deg, #060606 0%, #0b0909 100%);
          color: #f3ede4;
          padding: 60px 0 80px;
          border-bottom: 1px solid rgba(253, 237, 228, 0.05);
        }

        .mobile-pass-shell {
          width: 100%;
          padding: 0 20px;
        }

        .mobile-pass-intro {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }

        .mobile-pass-kicker {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.55);
        }

        .mobile-pass-heading {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 2.2rem;
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.04em;
        }

        .mobile-pass-copy {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.95rem;
          line-height: 1.45;
          color: rgba(243, 237, 228, 0.7);
        }

        .mobile-pass-rule {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 10px;
        }

        .mobile-pass-rule-index {
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.45);
        }

        .mobile-pass-rule-line {
          position: relative;
          flex: 1;
          height: 1px;
          background: rgba(243, 237, 228, 0.1);
          overflow: hidden;
        }

        .mobile-pass-rule-line span {
          position: absolute;
          inset: 0;
          transform-origin: left center;
          background: linear-gradient(90deg, #f3ede4, rgba(243, 237, 228, 0.2));
          transition: transform 100ms ease;
        }

        .mobile-pass-stage {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .mobile-pass-stage-top {
          display: flex;
          justify-content: space-between;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.4);
        }

        .mobile-pass-viewport {
          overflow-x: auto;
          scrollbar-width: none;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
          margin: 0 -20px;
          padding: 10px 20px 20px;
        }

        .mobile-pass-viewport::-webkit-scrollbar {
          display: none;
        }

        .mobile-pass-track {
          display: flex;
          gap: 16px;
          width: max-content;
        }

        .mobile-pass-card {
          scroll-snap-align: center;
          width: 76vw;
          max-width: 280px;
          background: #0f0d0d;
          border: 1px solid rgba(243, 237, 228, 0.08);
          display: flex;
          flex-direction: column;
          position: relative;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          transition: border-color 200ms ease;
        }

        .mobile-pass-card.is-active {
          border-color: rgba(243, 237, 228, 0.24);
        }

        .mobile-card-marks span {
          position: absolute;
          width: 12px;
          height: 12px;
          border-color: rgba(243, 237, 228, 0.25);
          border-style: solid;
          z-index: 2;
          pointer-events: none;
        }

        .mobile-card-marks span:nth-child(1) {
          top: 8px;
          left: 8px;
          border-width: 1px 0 0 1px;
        }

        .mobile-card-marks span:nth-child(2) {
          top: 8px;
          right: 8px;
          border-width: 1px 1px 0 0;
        }

        .mobile-card-marks span:nth-child(3) {
          bottom: 8px;
          left: 8px;
          border-width: 0 0 1px 1px;
        }

        .mobile-card-marks span:nth-child(4) {
          bottom: 8px;
          right: 8px;
          border-width: 0 1px 1px 0;
        }

        .mobile-card-media {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          background: #151212;
          overflow: hidden;
        }

        .mobile-card-image-blur {
          object-fit: cover;
          filter: blur(20px) opacity(0.2) saturate(0.5);
          transform: scale(1.1);
        }

        .mobile-card-image {
          object-fit: cover;
        }

        .mobile-card-format {
          position: absolute;
          right: 12px;
          top: 12px;
          padding: 4px 8px;
          background: rgba(7, 7, 7, 0.75);
          border: 1px solid rgba(243, 237, 228, 0.12);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.75);
        }

        .mobile-card-body {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.01), transparent);
        }

        .mobile-card-meta {
          display: flex;
          justify-content: space-between;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.5);
        }

        .mobile-card-body h3 {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.03em;
        }

        .mobile-card-body p {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.8rem;
          line-height: 1.4;
          color: rgba(243, 237, 228, 0.65);
        }

        .mobile-pass-details-footer {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-pass-detail {
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(243, 237, 228, 0.08);
        }

        .mobile-pass-detail-label {
          margin: 0 0 6px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.4);
        }

        .mobile-pass-detail h3 {
          margin: 0 0 6px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 1.3rem;
          line-height: 1.1;
          letter-spacing: -0.03em;
        }

        .mobile-pass-detail p {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.85rem;
          line-height: 1.45;
          color: rgba(243, 237, 228, 0.6);
        }

        .mobile-pass-controls {
          display: flex;
          gap: 10px;
        }

        .mobile-pass-controls button {
          flex: 1;
          padding: 12px;
          border: 1px solid rgba(243, 237, 228, 0.15);
          background: transparent;
          color: #f3ede4;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .mobile-pass-controls button:disabled {
          opacity: 0.3;
          pointer-events: none;
        }
      `}</style>
    </section>
  );
}
