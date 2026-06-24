"use client";

import { useEffect, useRef, useState } from "react";

const stations = [
  {
    label: "Source",
    short: "Research, ingredients, surfaces",
    detail:
      "Ingredients, references, surfaces, and appetite cues are gathered before the first frame.",
    note: "We collect appetite cues before the camera ever arrives.",
    metric: "References / ingredients / cues",
  },
  {
    label: "Compose",
    short: "Plating, angles, negative space",
    detail:
      "Angles, props, light falloff, and negative space are chosen like plating decisions.",
    note: "The frame is plated before it is photographed.",
    metric: "Angles / props / lighting",
  },
  {
    label: "Capture",
    short: "Motion, stills, paid formats",
    detail:
      "Every shot is built to hold attention in motion, stills, and paid formats.",
    note: "Every asset is built to perform across the full campaign stack.",
    metric: "Stills / motion / social",
  },
  {
    label: "Serve",
    short: "Delivery, launch, recall",
    detail:
      "The final cut leaves the kitchen ready to sell, launch, and stay remembered.",
    note: "The work leaves the kitchen ready to move revenue, not just win praise.",
    metric: "Launch / menu / memory",
  },
];

export default function MobileMiseEnPlace() {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleStation = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch((err) => {
              console.warn("Mobile video play failed or interrupted:", err);
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(video);

    return () => {
      observer.unobserve(video);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="mobile-mise-root">
      <div className="mobile-mise-shell">
        {/* Intro Header */}
        <div className="mobile-mise-intro">
          <p className="mobile-mise-kicker">Mise en Place</p>
          <h2 className="mobile-mise-heading">
            Appetite gets the attention. Structure makes it feel expensive.
          </h2>
          <div className="mobile-mise-video-container">
            <video
              ref={videoRef}
              src="/videos/horizontal-video.webm"
              loop
              muted
              playsInline
              preload="metadata"
              className="mobile-mise-video"
            />
          </div>
        </div>

        {/* Tactile Accordion Board */}
        <div className="mobile-mise-board">
          {stations.map((station, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={station.label}
                className={`mobile-station-panel ${isActive ? "is-active" : ""}`}
              >
                {/* Header Row (Trigger) */}
                <button
                  type="button"
                  onClick={() => toggleStation(index)}
                  className="mobile-station-trigger"
                  aria-expanded={isActive}
                >
                  <div className="flex items-center gap-4">
                    <span className="mobile-station-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mobile-station-label">{station.label}</span>
                  </div>
                  <div className={`mobile-station-arrow ${isActive ? "is-open" : ""}`} />
                </button>

                {/* Collapsible Details Body */}
                <div
                  className={`mobile-station-content ${
                    isActive ? "opacity-100 max-h-[400px] py-4" : "opacity-0 max-h-0 overflow-hidden"
                  }`}
                >
                  <p className="mobile-station-short">{station.short}</p>
                  <p className="mobile-station-detail">{station.detail}</p>
                  
                  <div className="mobile-station-quote">
                    <p>{station.note}</p>
                  </div>

                  <div className="mobile-station-meta">
                    <div className="flex flex-col gap-1">
                      <span className="meta-label">Metrics Focus</span>
                      <span className="meta-val">{station.metric}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .mobile-mise-root {
          background: #f2eee7;
          color: #121111;
          padding: 72px 0;
          border-bottom: 1px solid rgba(18, 17, 17, 0.08);
        }

        .mobile-mise-shell {
          padding: 0 20px;
        }

        .mobile-mise-intro {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }

        .mobile-mise-kicker {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(18, 17, 17, 0.55);
        }

        .mobile-mise-heading {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 2.2rem;
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.04em;
        }

        .mobile-mise-video-container {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border: 1px solid rgba(18, 17, 17, 0.12);
          box-shadow: 0 8px 24px rgba(18, 17, 17, 0.08);
          border-radius: 0px;
        }

        .mobile-mise-video {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
        }

        .mobile-mise-board {
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: #0c0b0b;
          padding: 16px;
          border: 1px solid rgba(18, 17, 17, 0.08);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }

        .mobile-station-panel {
          border-bottom: 1px solid rgba(242, 238, 231, 0.08);
          transition: all 300ms ease;
        }

        .mobile-station-panel:last-child {
          border-bottom: none;
        }

        .mobile-station-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: justify;
          justify-content: space-between;
          padding: 16px 0;
          background: transparent;
          border: none;
          color: #f4ede5;
          font-family: "Rethink Sans", sans-serif;
          text-align: left;
          -webkit-tap-highlight-color: transparent;
        }

        .mobile-station-num {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: rgba(244, 237, 229, 0.4);
        }

        .mobile-station-label {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .mobile-station-arrow {
          width: 10px;
          height: 10px;
          border-right: 1.5px solid #f4ede5;
          border-bottom: 1.5px solid #f4ede5;
          transform: rotate(45deg);
          transition: transform 300ms ease;
          margin-right: 4px;
        }

        .mobile-station-arrow.is-open {
          transform: rotate(-135deg);
        }

        .mobile-station-content {
          transition: all 300ms ease;
        }

        .mobile-station-short {
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #bb2026;
          margin: 0 0 10px;
        }

        .mobile-station-detail {
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.9rem;
          line-height: 1.45;
          color: rgba(244, 237, 229, 0.75);
          margin: 0 0 16px;
        }

        .mobile-station-quote {
          background: rgba(242, 238, 231, 0.03);
          border-left: 2px solid #bb2026;
          padding: 10px 12px;
          margin: 0 0 16px;
        }

        .mobile-station-quote p {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.85rem;
          font-style: italic;
          line-height: 1.4;
          color: rgba(244, 237, 229, 0.7);
        }

        .mobile-station-meta {
          border-top: 1px solid rgba(242, 238, 231, 0.08);
          padding-top: 12px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.7rem;
        }

        .meta-label {
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(244, 237, 229, 0.4);
        }

        .meta-val {
          font-weight: 600;
          color: rgba(244, 237, 229, 0.8);
        }
      `}</style>
    </section>
  );
}
