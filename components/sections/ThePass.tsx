"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const featuredProjects = [
  {
    title: "Launch Cut",
    category: "Campaign stills",
    format: "4:5 / Paid social",
    note: "Built to stop the thumb before the first line of copy.",
    image: "/images/s3/optimized/03.webp",
  },
  {
    title: "House Pour",
    category: "Menu system",
    format: "9:16 / Reels cover",
    note: "A frame chosen for appetite, restraint, and premium signal.",
    image: "/images/s3/optimized/06.webp",
  },
  {
    title: "Quiet Heat",
    category: "Restaurant launch",
    format: "16:9 / Hero motion",
    note: "Composed like a plated course: exact, graphic, and immediate.",
    image: "/images/s3/optimized/09.webp",
  },
  {
    title: "After Service",
    category: "Brand archive",
    format: "1:1 / Editorial crop",
    note: "The kind of image that makes the whole brand feel more expensive.",
    image: "/images/s3/optimized/12.webp",
  },
];

export default function ThePass() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startProgress: 0,
  });
  const goToCardRef = useRef<(index: number) => void>(() => {});
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  const progressLabel = useMemo(() => {
    return `${String(activeIndex + 1).padStart(2, "0")} / ${String(
      featuredProjects.length,
    ).padStart(2, "0")}`;
  }, [activeIndex]);

  useLayoutEffect(() => {
    if (!sectionRef.current || !viewportRef.current || !trackRef.current)
      return;

    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const mm = gsap.matchMedia();

    const clampProgress = (value: number) => gsap.utils.clamp(0, 1, value);

    const updateActiveCard = () => {
      const viewportBounds = viewport.getBoundingClientRect();
      const viewportCenter = viewportBounds.left + viewportBounds.width / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardBounds = card.getBoundingClientRect();
        const cardCenter = cardBounds.left + cardBounds.width / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex((current) =>
        current === closestIndex ? current : closestIndex,
      );
    };

    const setScrollProgress = (nextProgress: number) => {
      const safeProgress = clampProgress(nextProgress);
      setProgress((current) =>
        Math.abs(current - safeProgress) < 0.002 ? current : safeProgress,
      );
    };

    const goToCard = (index: number) => {
      const trigger = scrollTriggerRef.current;
      if (!trigger) return;

      const boundedIndex = gsap.utils.clamp(
        0,
        featuredProjects.length - 1,
        index,
      );
      const targetProgress =
        featuredProjects.length === 1
          ? 0
          : boundedIndex / (featuredProjects.length - 1);
      const targetScroll =
        trigger.start + (trigger.end - trigger.start) * targetProgress;

      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    };

    goToCardRef.current = goToCard;

    const setupDrag = () => {
      const handlePointerDown = (event: PointerEvent) => {
        if (!scrollTriggerRef.current) return;
        dragStateRef.current = {
          active: true,
          startX: event.clientX,
          startProgress: scrollTriggerRef.current.progress,
        };
        viewport.setPointerCapture(event.pointerId);
      };

      const handlePointerMove = (event: PointerEvent) => {
        const trigger = scrollTriggerRef.current;
        if (!trigger || !dragStateRef.current.active) return;

        const overflow = Math.max(track.scrollWidth - viewport.clientWidth, 1);
        const delta = event.clientX - dragStateRef.current.startX;
        const progressDelta = delta / overflow;
        const nextProgress = dragStateRef.current.startProgress - progressDelta;
        const targetScroll =
          trigger.start +
          (trigger.end - trigger.start) * clampProgress(nextProgress);
        trigger.scroll(targetScroll);
      };

      const handlePointerUp = (event: PointerEvent) => {
        if (!dragStateRef.current.active) return;
        dragStateRef.current.active = false;
        if (viewport.hasPointerCapture(event.pointerId)) {
          viewport.releasePointerCapture(event.pointerId);
        }
      };

      viewport.addEventListener("pointerdown", handlePointerDown);
      viewport.addEventListener("pointermove", handlePointerMove);
      viewport.addEventListener("pointerup", handlePointerUp);
      viewport.addEventListener("pointercancel", handlePointerUp);

      return () => {
        viewport.removeEventListener("pointerdown", handlePointerDown);
        viewport.removeEventListener("pointermove", handlePointerMove);
        viewport.removeEventListener("pointerup", handlePointerUp);
        viewport.removeEventListener("pointercancel", handlePointerUp);
      };
    };

    mm.add("(min-width: 961px)", () => {
      setIsDesktop(true);
      const getShift = () =>
        Math.max(track.scrollWidth - viewport.clientWidth, 0);

      const tween = gsap.to(track, {
        x: () => -getShift(),
        ease: "none",
        overwrite: "auto",
      });

      const trigger = ScrollTrigger.create({
        trigger: section,
        animation: tween,
        start: "top top",
        end: () =>
          `+=${Math.max(getShift() + window.innerHeight * 0.35, window.innerHeight * 1.15)}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: () => {
          updateActiveCard();
          setScrollProgress(scrollTriggerRef.current?.progress ?? 0);
        },
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          updateActiveCard();
        },
      });

      scrollTriggerRef.current = trigger;
      updateActiveCard();

      const cleanupDrag = setupDrag();

      return () => {
        cleanupDrag?.();
        scrollTriggerRef.current = null;
        tween.kill();
        trigger.kill();
      };
    });

    mm.add("(max-width: 960px)", () => {
      setIsDesktop(false);
      setProgress(0);
      setActiveIndex(0);

      const handleScroll = () => {
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        const nextProgress =
          maxScroll <= 0 ? 0 : viewport.scrollLeft / maxScroll;
        setScrollProgress(nextProgress);

        const centers = cardRefs.current.map((card) => {
          if (!card) return Number.POSITIVE_INFINITY;
          return Math.abs(
            card.offsetLeft +
              card.offsetWidth / 2 -
              (viewport.scrollLeft + viewport.clientWidth / 2),
          );
        });

        const closestIndex = centers.indexOf(Math.min(...centers));
        setActiveIndex(closestIndex === -1 ? 0 : closestIndex);
      };

      handleScroll();
      viewport.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        viewport.removeEventListener("scroll", handleScroll);
      };
    });

    const handleResize = () => {
      updateActiveCard();
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mm.revert();
    };
  }, []);

  const handleStep = (direction: -1 | 1) => {
    if (isDesktop) {
      const target = gsap.utils.clamp(
        0,
        featuredProjects.length - 1,
        activeIndex + direction,
      );
      goToCardRef.current(target);
      return;
    }

    const viewport = viewportRef.current;
    const targetCard =
      cardRefs.current[
        gsap.utils.clamp(
          0,
          featuredProjects.length - 1,
          activeIndex + direction,
        )
      ];

    if (!viewport || !targetCard) return;

    viewport.scrollTo({
      left: targetCard.offsetLeft - 24,
      behavior: "smooth",
    });
  };

  return (
    <section ref={sectionRef} id="showcase" className="pass-root scroll-mt-24">
      <div className="pass-shell">
        <div className="pass-sticky">
          <div className="pass-intro">
            <p className="pass-kicker">The Pass</p>
            <h2 className="pass-heading">
              Proof, chosen with the same discipline as the final plate.
            </h2>
            <p className="pass-copy">
              Nomad does not present a feed of work. We edit for memory,
              appetite, and visual authority, then pass each frame forward at
              the right moment.
            </p>

            <div className="pass-rule">
              <span className="pass-rule-index">{progressLabel}</span>
              <span className="pass-rule-line">
                <span style={{ transform: `scaleX(${progress || 0.06})` }} />
              </span>
            </div>

            <div className="pass-detail">
              <p className="pass-detail-label">Current selection</p>
              <h3>{featuredProjects[activeIndex]?.title}</h3>
              <p>{featuredProjects[activeIndex]?.note}</p>
            </div>

            <div className="pass-controls">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous project"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next project"
              >
                Next
              </button>
            </div>
          </div>

          <div className="pass-stage">
            <div className="pass-stage-top">
              <span>Selected frames</span>
              <span>
                {isDesktop ? "Scroll or drag sideways" : "Swipe sideways"}
              </span>
            </div>

            <div ref={viewportRef} className="pass-viewport" data-cursor="drag" data-cursor-text="Drag">
              <div ref={trackRef} className="pass-track">
                {featuredProjects.map((project, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <article
                      key={project.title}
                      ref={(element) => {
                        cardRefs.current[index] = element;
                      }}
                      className={`pass-card${isActive ? " is-active" : ""}`}
                      data-cursor="view"
                      data-cursor-text={project.title}
                    >
                      <div className="pass-card-marks" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>

                      <div className="pass-card-media">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 80vw, 36vw"
                          className="pass-card-image"
                          quality={90}
                          priority={index < 2}
                        />
                      </div>

                      <div className="pass-card-body">
                        <div className="pass-card-meta">
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          <span>{project.category}</span>
                        </div>
                        <h3>{project.title}</h3>
                        <p>{project.note}</p>
                      </div>

                      <div className="pass-card-format">{project.format}</div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .pass-root {
          position: relative;
          min-height: 100vh;
          background:
            radial-gradient(
              circle at top center,
              rgba(153, 27, 31, 0.12),
              transparent 22%
            ),
            linear-gradient(180deg, #060606 0%, #0b0909 100%);
          color: #f3ede4;
          overflow: clip;
        }

        .pass-shell {
          width: min(100%, 1480px);
          margin: 0 auto;
          padding: 0 clamp(24px, 4vw, 48px);
        }

        .pass-sticky {
          min-height: 100vh;
          display: grid;
          grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
          align-items: center;
          gap: clamp(28px, 4vw, 56px);
          padding: clamp(44px, 6vw, 80px) 0;
        }

        .pass-intro {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 20px;
        }

        .pass-kicker {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.62);
        }

        .pass-heading {
          margin: 0;
          max-width: 10ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(2.9rem, 4vw, 4.8rem);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.06em;
        }

        .pass-copy {
          margin: 0;
          max-width: 30ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(0.98rem, 1.1vw, 1.1rem);
          line-height: 1.45;
          color: rgba(243, 237, 228, 0.72);
        }

        .pass-rule {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 8px;
        }

        .pass-rule-index {
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.8rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.55);
          white-space: nowrap;
        }

        .pass-rule-line {
          position: relative;
          flex: 1;
          height: 1px;
          background: rgba(243, 237, 228, 0.12);
          overflow: hidden;
        }

        .pass-rule-line span {
          position: absolute;
          inset: 0;
          transform-origin: left center;
          background: linear-gradient(90deg, #f3ede4, rgba(243, 237, 228, 0.2));
        }

        .pass-detail {
          padding: 20px 20px 22px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(243, 237, 228, 0.12);
          backdrop-filter: blur(16px);
        }

        .pass-detail-label {
          margin: 0 0 10px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.46);
        }

        .pass-detail h3 {
          margin: 0 0 10px;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1.7rem, 2.3vw, 2.4rem);
          line-height: 0.95;
          letter-spacing: -0.05em;
        }

        .pass-detail p {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.98rem;
          line-height: 1.5;
          color: rgba(243, 237, 228, 0.7);
        }

        .pass-controls {
          display: flex;
          gap: 12px;
        }

        .pass-controls button {
          min-width: 110px;
          padding: 12px 16px;
          border: 1px solid rgba(243, 237, 228, 0.2);
          background: transparent;
          color: #f3ede4;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          cursor: pointer;
          transition:
            background 180ms ease,
            border-color 180ms ease,
            transform 180ms ease;
        }

        .pass-controls button:hover {
          background: rgba(243, 237, 228, 0.08);
          border-color: rgba(243, 237, 228, 0.42);
          transform: translateY(-1px);
        }

        .pass-stage {
          position: relative;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .pass-stage-top {
          display: flex;
          justify-content: space-between;
          gap: 24px;
          padding: 0 4px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.48);
        }

        .pass-viewport {
          overflow: hidden;
          border-top: 1px solid rgba(243, 237, 228, 0.12);
          border-bottom: 1px solid rgba(243, 237, 228, 0.12);
          padding: 24px 0;
          cursor: grab;
          user-select: none;
          touch-action: pan-y;
        }

        .pass-viewport:active {
          cursor: grabbing;
        }

        .pass-track {
          display: flex;
          align-items: stretch;
          gap: clamp(18px, 2vw, 30px);
          width: max-content;
          padding-right: clamp(40px, 8vw, 120px);
          will-change: transform;
        }

        .pass-card {
          position: relative;
          width: clamp(320px, 34vw, 520px);
          min-height: clamp(520px, 66vh, 700px);
          display: flex;
          flex-direction: column;
          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.03),
              rgba(255, 255, 255, 0)
            ),
            #0f0d0d;
          border: 1px solid rgba(243, 237, 228, 0.12);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.06),
            0 30px 80px rgba(0, 0, 0, 0.24);
          overflow: hidden;
          transform: scale(0.95);
          opacity: 0.58;
          transition:
            transform 240ms ease,
            opacity 240ms ease,
            border-color 240ms ease,
            box-shadow 240ms ease;
        }

        .pass-card.is-active {
          transform: scale(1);
          opacity: 1;
          border-color: rgba(243, 237, 228, 0.32);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            0 40px 100px rgba(0, 0, 0, 0.34);
        }

        .pass-card-marks span {
          position: absolute;
          width: 18px;
          height: 18px;
          border-color: rgba(243, 237, 228, 0.38);
          border-style: solid;
          z-index: 2;
          pointer-events: none;
        }

        .pass-card-marks span:nth-child(1) {
          top: 14px;
          left: 14px;
          border-width: 1px 0 0 1px;
        }

        .pass-card-marks span:nth-child(2) {
          top: 14px;
          right: 14px;
          border-width: 1px 1px 0 0;
        }

        .pass-card-marks span:nth-child(3) {
          bottom: 14px;
          left: 14px;
          border-width: 0 0 1px 1px;
        }

        .pass-card-marks span:nth-child(4) {
          right: 14px;
          bottom: 14px;
          border-width: 0 1px 1px 0;
        }

        .pass-card-media {
          position: relative;
          height: 72%;
          overflow: hidden;
          background: #151212;
        }

        .pass-card-image {
          object-fit: cover;
          filter: saturate(0.92) contrast(1.03);
          transition: transform 300ms ease;
        }

        .pass-card.is-active .pass-card-image {
          transform: scale(1.03);
        }

        .pass-card-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          justify-content: space-between;
          gap: 18px;
          padding: 22px 24px 26px;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.02), transparent),
            linear-gradient(
              180deg,
              rgba(107, 15, 20, 0.15),
              rgba(107, 15, 20, 0)
            );
        }

        .pass-card-meta {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.58);
        }

        .pass-card-body h3 {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(2rem, 2.6vw, 3.1rem);
          font-weight: 700;
          line-height: 0.92;
          letter-spacing: -0.06em;
        }

        .pass-card-body p {
          margin: 0;
          max-width: 24ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.98rem;
          line-height: 1.45;
          color: rgba(243, 237, 228, 0.72);
        }

        .pass-card-format {
          position: absolute;
          right: 20px;
          top: 20px;
          padding: 8px 10px;
          background: rgba(7, 7, 7, 0.68);
          border: 1px solid rgba(243, 237, 228, 0.18);
          backdrop-filter: blur(16px);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.74);
        }

        @media (max-width: 960px) {
          .pass-sticky {
            min-height: auto;
            grid-template-columns: 1fr;
            padding: 72px 0 80px;
          }

          .pass-heading {
            max-width: 12ch;
          }

          .pass-stage-top {
            gap: 12px;
            font-size: 0.72rem;
          }

          .pass-viewport {
            overflow-x: auto;
            cursor: auto;
            padding-bottom: 14px;
            scrollbar-width: none;
          }

          .pass-viewport::-webkit-scrollbar {
            display: none;
          }

          .pass-track {
            transform: none !important;
            padding-right: 24px;
          }

          .pass-card {
            width: min(82vw, 420px);
            min-height: 520px;
            transform: none;
            opacity: 1;
          }

          .pass-controls button {
            min-width: 0;
            flex: 1;
          }
        }
      `}</style>
    </section>
  );
}
