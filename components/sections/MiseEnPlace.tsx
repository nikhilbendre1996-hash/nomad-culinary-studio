"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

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

export default function MiseEnPlace() {
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const modulesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      modulesRef.current.forEach((module, index) => {
        if (!module) return;

        gsap.fromTo(
          module,
          {
            y: 60 + index * 12,
            x: index % 2 === 0 ? -24 : 24,
            opacity: 0,
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: module,
              start: "top 78%",
            },
          },
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="mise-root">
      <div className="mise-shell">
        <div className="mise-intro">
          <div className="mise-intro-main">
            <p className="mise-kicker">Mise en Place</p>
            <h2 className="mise-heading">
              Appetite gets the attention. Structure makes it feel expensive.
            </h2>
          </div>

          <div className="mise-intro-side">
            <p className="mise-copy">
              Nomad builds culinary storytelling the way a serious kitchen
              builds service: measured, prepped, and ready before the heat
              arrives.
            </p>

            <div className="mise-intro-rule" aria-hidden="true">
              <span />
            </div>

            <p className="mise-intro-caption">
              A prep board, not a brochure. Hover or tap each station to see how
              the work sharpens before launch.
            </p>
          </div>
        </div>

        <div
          ref={boardRef}
          className="mise-board"
          onPointerMove={(event) => {
            const board = boardRef.current;
            if (!board) return;

            const bounds = board.getBoundingClientRect();
            board.style.setProperty(
              "--mise-glow-x",
              `${event.clientX - bounds.left}px`,
            );
            board.style.setProperty(
              "--mise-glow-y",
              `${event.clientY - bounds.top}px`,
            );
          }}
        >
          <div className="mise-grid" aria-hidden="true" />
          <div className="mise-glow" aria-hidden="true" />

          <div
            className="mise-panel mise-panel-hero"
            ref={(node) => {
              modulesRef.current[0] = node;
            }}
          >
            <span className="mise-panel-index">00</span>
            <div className="mise-panel-hero-copy">
              <p className="mise-panel-note">
                Culinary discipline. Editorial precision. Shot with intent.
              </p>
              <div className="mise-spotlight">
                <p className="mise-spotlight-label">Active station</p>
                <div className="mise-spotlight-head">
                  <h3>{stations[activeIndex].label}</h3>
                  <span>{String(activeIndex + 1).padStart(2, "0")}</span>
                </div>
                <p className="mise-spotlight-note">
                  {stations[activeIndex].note}
                </p>
                <div className="mise-spotlight-meta">
                  <span>{stations[activeIndex].metric}</span>
                  <span>Prep before pressure</span>
                </div>
              </div>
            </div>
            <p className="mise-watermark" aria-hidden="true">
              {stations[activeIndex].label}
            </p>
          </div>

          {stations.map((station, index) => (
            <div
              key={station.label}
              className={`mise-panel mise-panel-station mise-panel-${station.label.toLowerCase()}${index === activeIndex ? " is-active" : ""}`}
              ref={(node) => {
                modulesRef.current[index + 1] = node;
              }}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              role="button"
              tabIndex={0}
              aria-pressed={index === activeIndex}
              data-cursor="open"
              data-cursor-text={station.label}
            >
              <span className="mise-panel-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="mise-panel-station-head">
                <h3>{station.label}</h3>
                <span className="mise-panel-dot" aria-hidden="true" />
              </div>
              <p className="mise-panel-station-short">{station.short}</p>
              <p>{station.detail}</p>
            </div>
          ))}

          <div
            className="mise-rail"
            ref={(node) => {
              modulesRef.current[5] = node;
            }}
          >
            <span className="mise-rail-label">
              Built for launches, menus, campaigns, and brands with appetite for
              distinction.
            </span>
            <span className="mise-rail-progress" aria-hidden="true">
              <span
                style={{
                  width: `${((activeIndex + 1) / stations.length) * 100}%`,
                }}
              />
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .mise-root {
          position: relative;
          background:
            radial-gradient(
              circle at top left,
              rgba(153, 27, 31, 0.08),
              transparent 24%
            ),
            #f2eee7;
          color: #121111;
          overflow: hidden;
        }

        .mise-shell {
          width: min(100%, 1480px);
          margin: 0 auto;
          padding: clamp(88px, 9vw, 128px) clamp(24px, 4vw, 48px);
        }

        .mise-intro {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(260px, 0.8fr);
          gap: clamp(24px, 4vw, 72px);
          align-items: end;
          margin-bottom: clamp(40px, 5vw, 64px);
        }

        .mise-intro-main {
          min-width: 0;
        }

        .mise-intro-side {
          display: grid;
          gap: 18px;
          align-content: end;
          padding-bottom: 10px;
        }

        .mise-kicker {
          margin: 0 0 16px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(18, 17, 17, 0.52);
        }

        .mise-heading {
          margin: 0;
          max-width: 9.8ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(3rem, 5vw, 5.8rem);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.06em;
        }

        .mise-copy {
          margin: 0;
          max-width: 30ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1rem, 1.15vw, 1.12rem);
          line-height: 1.5;
          color: rgba(18, 17, 17, 0.68);
        }

        .mise-intro-rule {
          height: 1px;
          background: rgba(18, 17, 17, 0.14);
          overflow: hidden;
        }

        .mise-intro-rule span {
          display: block;
          width: min(160px, 45%);
          height: 100%;
          background: linear-gradient(90deg, #991b1f, rgba(153, 27, 31, 0.08));
        }

        .mise-intro-caption {
          margin: 0;
          max-width: 28ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          line-height: 1.5;
          text-transform: uppercase;
          color: rgba(18, 17, 17, 0.5);
        }

        .mise-board {
          --mise-glow-x: 50%;
          --mise-glow-y: 30%;
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1.38fr) minmax(340px, 0.98fr);
          grid-template-rows:
            clamp(230px, 18vw, 270px)
            clamp(230px, 18vw, 270px)
            minmax(240px, auto)
            auto;
          grid-template-areas:
            "hero source"
            "hero compose"
            "capture serve"
            "rail rail";
          gap: 18px;
          padding: clamp(26px, 3vw, 36px);
          background: linear-gradient(
            180deg,
            rgba(12, 11, 11, 0.96),
            rgba(18, 16, 16, 0.98)
          );
          border: 1px solid rgba(18, 17, 17, 0.12);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            0 30px 80px rgba(18, 17, 17, 0.14);
          overflow: hidden;
        }

        .mise-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(242, 238, 231, 0.045) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(242, 238, 231, 0.045) 1px,
              transparent 1px
            );
          background-size: 120px 120px;
          pointer-events: none;
        }

        .mise-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(
              circle at var(--mise-glow-x) var(--mise-glow-y),
              rgba(187, 32, 38, 0.18),
              transparent 24%
            ),
            radial-gradient(
              circle at 20% 85%,
              rgba(242, 238, 231, 0.08),
              transparent 30%
            );
          mix-blend-mode: screen;
          pointer-events: none;
        }

        .mise-panel,
        .mise-rail {
          position: relative;
          z-index: 1;
          min-height: 180px;
        }

        .mise-panel {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          padding: 24px;
          border: 1px solid rgba(242, 238, 231, 0.16);
          color: #f4ede5;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.03), transparent),
            rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(10px);
          transition:
            transform 220ms ease,
            border-color 220ms ease,
            background 220ms ease,
            box-shadow 220ms ease;
        }

        .mise-panel-index {
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(244, 237, 229, 0.48);
        }

        .mise-panel-hero {
          grid-area: hero;
          min-height: 0;
          overflow: hidden;
          padding-bottom: 198px;
          background:
            linear-gradient(
              180deg,
              rgba(153, 27, 31, 0.24),
              rgba(153, 27, 31, 0.04)
            ),
            rgba(255, 255, 255, 0.03);
        }

        .mise-panel-hero-copy {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: 20px;
          min-height: 100%;
          padding-bottom: 0;
        }

        .mise-panel-note {
          margin: 0;
          max-width: 7.4ch;
          font-family: "DM Serif Display", serif;
          font-size: clamp(2.45rem, 3.3vw, 4rem);
          line-height: 0.92;
          letter-spacing: -0.04em;
        }

        .mise-spotlight {
          position: absolute;
          right: 24px;
          bottom: 24px;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 0;
          width: min(100%, 420px);
          max-width: none;
          padding: 20px;
          border: 1px solid rgba(244, 237, 229, 0.12);
          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.06),
              rgba(255, 255, 255, 0.02)
            ),
            rgba(0, 0, 0, 0.14);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }

        .mise-spotlight-label {
          margin: 0 0 10px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(244, 237, 229, 0.48);
        }

        .mise-spotlight-head {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: baseline;
          margin-bottom: 12px;
        }

        .mise-spotlight-head h3 {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1.8rem, 2.4vw, 2.5rem);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.05em;
        }

        .mise-spotlight-head span {
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(244, 237, 229, 0.44);
        }

        .mise-spotlight-note {
          margin: 0;
          max-width: 24ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: 1rem;
          line-height: 1.4;
          color: rgba(244, 237, 229, 0.78);
        }

        .mise-spotlight-meta {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid rgba(244, 237, 229, 0.12);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(244, 237, 229, 0.56);
        }

        .mise-watermark {
          position: absolute;
          right: 22px;
          top: 18px;
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1rem, 1.6vw, 1.4rem);
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(244, 237, 229, 0.18);
          pointer-events: none;
        }

        .mise-panel-station h3 {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1.45rem, 2vw, 2rem);
          font-weight: 700;
          line-height: 0.94;
          letter-spacing: -0.05em;
        }

        .mise-panel-station p {
          margin: 0;
          max-width: 28ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.94rem;
          line-height: 1.45;
          color: rgba(244, 237, 229, 0.72);
        }

        .mise-panel-station-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .mise-panel-station-short {
          font-size: 0.74rem !important;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(244, 237, 229, 0.5) !important;
        }

        .mise-panel-dot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background: rgba(244, 237, 229, 0.22);
          box-shadow: 0 0 0 1px rgba(244, 237, 229, 0.14);
          transition:
            background 220ms ease,
            box-shadow 220ms ease,
            transform 220ms ease;
        }

        .mise-panel-station {
          min-height: 0;
          cursor: pointer;
        }

        .mise-source {
          grid-area: source;
        }

        .mise-compose {
          grid-area: compose;
        }

        .mise-capture {
          grid-area: capture;
        }

        .mise-serve {
          grid-area: serve;
        }

        .mise-panel-station:hover,
        .mise-panel-station:focus-visible,
        .mise-panel-station.is-active {
          transform: translateY(-4px);
          border-color: rgba(244, 237, 229, 0.28);
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.05), transparent),
            rgba(255, 255, 255, 0.04);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            0 16px 40px rgba(0, 0, 0, 0.18);
        }

        .mise-panel-station:hover .mise-panel-dot,
        .mise-panel-station:focus-visible .mise-panel-dot,
        .mise-panel-station.is-active .mise-panel-dot {
          background: #f4ede5;
          box-shadow:
            0 0 18px rgba(244, 237, 229, 0.45),
            0 0 0 1px rgba(244, 237, 229, 0.2);
          transform: scale(1.15);
        }

        .mise-panel-station:focus-visible {
          outline: 2px solid rgba(244, 237, 229, 0.42);
          outline-offset: 3px;
        }

        .mise-rail {
          grid-area: rail;
          min-height: 84px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 0 28px;
          background: linear-gradient(
            135deg,
            #bb2026 0%,
            #991b1f 52%,
            #6b0f14 100%
          );
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 20px 40px rgba(0, 0, 0, 0.22);
        }

        .mise-rail-label {
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1rem, 1.2vw, 1.18rem);
          font-weight: 600;
          line-height: 1.3;
          letter-spacing: -0.02em;
          color: #f7f2ec;
        }

        .mise-rail-progress {
          flex: 0 0 min(220px, 24vw);
          height: 1px;
          background: rgba(247, 242, 236, 0.28);
          overflow: hidden;
        }

        .mise-rail-progress span {
          display: block;
          height: 100%;
          background: #f7f2ec;
          transition: width 240ms ease;
        }

        @media (max-width: 1080px) {
          .mise-intro {
            grid-template-columns: 1fr;
          }

          .mise-board {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: auto auto auto auto;
            grid-template-areas:
              "hero hero"
              "source compose"
              "capture serve"
              "rail rail";
          }
        }

        @media (max-width: 720px) {
          .mise-shell {
            padding-top: 72px;
            padding-bottom: 72px;
          }

          .mise-board {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
            grid-template-areas:
              "hero"
              "source"
              "compose"
              "capture"
              "serve"
              "rail";
            padding: 18px;
          }

          .mise-spotlight {
            position: relative;
            right: auto;
            bottom: auto;
            width: 100%;
          }

          .mise-panel-hero,
          .mise-panel-station,
          .mise-rail {
            grid-column: auto;
          }

          .mise-panel-note {
            max-width: none;
          }

          .mise-watermark {
            top: 20px;
            right: 20px;
            font-size: 0.82rem;
          }

          .mise-rail {
            min-height: 100px;
            padding: 18px 20px;
            align-items: flex-start;
            flex-direction: column;
          }

          .mise-rail-progress {
            width: 100%;
            flex-basis: auto;
          }
        }
      `}</style>
    </section>
  );
}
