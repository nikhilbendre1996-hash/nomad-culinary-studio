"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import MobileNavbar from "@/components/layout/MobileNavbar";
import { useIsMobile } from "@/hooks/useIsMobile";

type ShowcaseItem = {
  title: string;
  service: string;
  note: string;
  image: string;
  width: number;
  height: number;
};

const showcaseItems: ShowcaseItem[] = [
  {
    title: "Cocktail Detail",
    service: "Product photography",
    note: "Macro-level liquid and ice textures that bring out colour, condensation, and premium finish.",
    image: "/images/s3/optimized/01.webp",
    width: 800,
    height: 1200,
  },
  {
    title: "Bottle & Glass",
    service: "Product photography",
    note: "Overhead composition with deliberate shadows that give each vessel its own weight and story.",
    image: "/images/s3/optimized/02.webp",
    width: 800,
    height: 1200,
  },
  {
    title: "Festive Spread",
    service: "E-commerce photography",
    note: "Seasonal product staging designed to hold warmth, gift appeal, and storefront click-through.",
    image: "/images/s3/optimized/03.webp",
    width: 800,
    height: 1000,
  },
  {
    title: "Sweets Flat-lay",
    service: "Product photography",
    note: "Premium gift-box composition with texture layering for catalogue, social, and print-ready usage.",
    image: "/images/s3/optimized/04.webp",
    width: 800,
    height: 1000,
  },
  {
    title: "Product Hero",
    service: "E-commerce photography",
    note: "Bold, colour-blocked hero treatment structured for impact across PDP pages and paid drops.",
    image: "/images/s3/optimized/05.webp",
    width: 800,
    height: 640,
  },
  {
    title: "PDP Pairing",
    service: "E-commerce photography",
    note: "Clean product-with-food styling for conversion-optimised listings and homepage hero placements.",
    image: "/images/s3/optimized/06.webp",
    width: 800,
    height: 1200,
  },
  {
    title: "Pack & Serve",
    service: "E-commerce photography",
    note: "Packaging-meets-plated styling built for storefronts where food context drives purchase intent.",
    image: "/images/s3/optimized/07.webp",
    width: 800,
    height: 1200,
  },
  {
    title: "Lifestyle Active",
    service: "E-commerce photography",
    note: "Athletic lifestyle integration that positions the product within aspirational daily routines.",
    image: "/images/s3/optimized/08.webp",
    width: 800,
    height: 1200,
  },
  {
    title: "Social Scene",
    service: "E-commerce photography",
    note: "Warm, candid product-in-use imagery designed for social storytelling and brand relatability.",
    image: "/images/s3/optimized/09.webp",
    width: 800,
    height: 1190,
  },
  {
    title: "Packaging Grid",
    service: "Product photography",
    note: "Controlled repetition study that showcases full product range with clarity and visual rhythm.",
    image: "/images/s3/optimized/10.webp",
    width: 800,
    height: 1116,
  },
  {
    title: "Dim Sum Spread",
    service: "Restaurant content",
    note: "Atmospheric table-down coverage that captures kitchen craft, colour, and dining ritual together.",
    image: "/images/s3/optimized/11.webp",
    width: 800,
    height: 1200,
  },
  {
    title: "Lifestyle Edit",
    service: "E-commerce photography",
    note: "Editorial flat-lay built for lifestyle positioning, seasonal campaigns, and aspirational brand reach.",
    image: "/images/s3/optimized/12.webp",
    width: 800,
    height: 1200,
  },
  {
    title: "Game Night",
    service: "E-commerce photography",
    note: "Playful scenario-driven composition designed for social reach, shareability, and brand personality.",
    image: "/images/s3/optimized/13.webp",
    width: 800,
    height: 1000,
  },
  {
    title: "Pattern Play",
    service: "E-commerce photography",
    note: "Repetition-led composition with complementary ingredients for hero banners and grid placements.",
    image: "/images/s3/optimized/14.webp",
    width: 800,
    height: 1200,
  },
];

const serviceNotes: Record<string, string> = {
  "Product Story-Telling":
    "Object-led compositions highlighting premium texture, light, and finish control to build brand narrative.",
  "Digital Ads":
    "High-performance campaign frames engineered for storefront conversion, launches, and paid social drops.",
  "Recipe Content":
    "Step-by-step culinary captures focused on ingredient clarity, preparation flow, and recipe recall.",
  "F&B Content":
    "Cinematic editorial coverage for ambitious food and beverage brands, highlighting flavor and craft.",
  "Stop-Motion Animations":
    "Rhythmic motion systems built for seamless ingredient loops, transitions, and social-first storytelling.",
};

const serviceCountMapping: Record<string, string[]> = {
  "Product Story-Telling": ["Product photography"],
  "Digital Ads": ["E-commerce photography"],
  "Recipe Content": ["Restaurant content"],
  "F&B Content": ["Restaurant content"],
  "Stop-Motion Animations": ["Stop-motion animations", "Stop-motion animation"],
};

const services = Object.entries(serviceNotes).map(([name, note]) => {
  const oldCategories = serviceCountMapping[name] || [name];
  return {
    name,
    note,
    count: showcaseItems.filter((item) => oldCategories.includes(item.service)).length,
  };
});

export default function ShowcasePage() {
  const isMobile = useIsMobile();
  return (
    <main className="showcase-root">
      {isMobile ? (
        <>
          <MobileNavbar />
          <div className="h-20" />
        </>
      ) : (
        <header className="showcase-header">
        <div className="showcase-header-shell">
          <div className="showcase-header-side showcase-header-side-left">
            <Link href="/#home" className="showcase-nav-link">
              Studio
            </Link>
            <Link href="/showcase" className="showcase-nav-link is-active">
              Showcase
            </Link>
          </div>

          <Link
            href="/#home"
            className="showcase-wordmark"
            aria-label="Nomad Culinary Studio home"
          >
            <Image
              src="/logo/wordmark.svg"
              alt="Nomad Culinary Studio"
              width={164}
              height={46}
              className="showcase-wordmark-image"
              priority
            />
          </Link>

          <div className="showcase-header-side showcase-header-side-right">
            <Link href="/contact" className="showcase-nav-link">
              Contact
            </Link>
            <Link href="/about" className="showcase-nav-link">
              About
            </Link>
          </div>
        </div>
        </header>
      )}

      <section className="showcase-hero">
        <div className="showcase-shell">
          <div className="showcase-hero-copy">
            <div
              className="showcase-guide-strip"
              aria-label="Showcase service lanes"
            >
              {services.map((service) => (
                <span key={service.name}>{service.name}</span>
              ))}
            </div>

            <div className="showcase-title-wrap">
              <h1 className="showcase-title">
                Frames built for appetite, <span>conversion, and recall.</span>
              </h1>
            </div>
          </div>

          <div className="showcase-service-grid">
            {services.map((service, index) => (
              <article key={service.name} className="showcase-service-card">
                <div className="showcase-service-meta">
                  <p className="showcase-service-index">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <span className="showcase-service-count">
                    {String(service.count).padStart(2, "0")} selections
                  </span>
                </div>
                <h2>{service.name}</h2>
                <p>{service.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="showcase-gallery-section">
        <div className="showcase-shell">
          <div className="showcase-gallery-top">
            <p>Project archive</p>
            <p>
              {String(showcaseItems.length).padStart(2, "0")} selected frames
            </p>
          </div>

          <div
            className="showcase-gallery"
            role="list"
            aria-label="Nomad Culinary Studio showcase gallery"
          >
            {showcaseItems.map((item, index) => (
              <article
                key={`${item.title}-${item.image}`}
                role="listitem"
                className="showcase-card"
                style={{ "--card-index": index } as CSSProperties}
              >
                <div className="showcase-card-media">
                  <Image
                    src={item.image}
                    alt={`${item.service} project image titled ${item.title}`}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 22vw"
                    className="showcase-card-image"
                    priority={index < 4}
                  />
                </div>

                <div className="showcase-card-copy">
                  <div className="showcase-card-meta">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{item.service}</span>
                  </div>

                  <h2>{item.title}</h2>
                  <p>{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="showcase-cta-section">
        <div className="showcase-shell showcase-cta-shell">
          <div>
            <p className="showcase-eyebrow">Next Project</p>
            <h2 className="showcase-cta-title">
              Need imagery that can sell,
              <span> travel, and stay memorable?</span>
            </h2>
          </div>

          <div className="showcase-cta-actions">
            <Link href="/contact" className="showcase-primary-link">
              Start a project
            </Link>
            <Link href="/#home" className="showcase-secondary-link">
              Back to studio
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .showcase-root {
          --showcase-bg: #060606;
          --showcase-surface: #10100f;
          --showcase-surface-soft: rgba(255, 255, 255, 0.02);
          --showcase-line: rgba(245, 236, 227, 0.08);
          --showcase-line-strong: rgba(245, 236, 227, 0.16);
          --showcase-text: #f5ece3;
          --showcase-text-soft: rgba(245, 236, 227, 0.68);
          --showcase-text-muted: rgba(245, 236, 227, 0.42);
          --showcase-accent: #9e241f;
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          background:
            radial-gradient(
              circle at top right,
              rgba(158, 36, 31, 0.12),
              transparent 20%
            ),
            radial-gradient(
              circle at bottom left,
              rgba(158, 36, 31, 0.08),
              transparent 28%
            ),
            var(--showcase-bg);
          color: var(--showcase-text);
        }

        .showcase-root::before,
        .showcase-root::after {
          content: "";
          pointer-events: none;
        }

        .showcase-root::before {
          position: fixed;
          inset: 0;
          z-index: 0;
          opacity: 0.52;
          background: repeating-linear-gradient(
            90deg,
            rgba(245, 236, 227, 0.12) 0,
            rgba(245, 236, 227, 0.12) 1px,
            transparent 1px,
            transparent 36px
          );
        }

        .showcase-root::after {
          position: absolute;
          inset: 0;
          z-index: 0;
          opacity: 0.34;
          background: repeating-linear-gradient(
            180deg,
            rgba(245, 236, 227, 0.1) 0,
            rgba(245, 236, 227, 0.1) 1px,
            transparent 1px,
            transparent 208px
          );
        }

        .showcase-root > * {
          position: relative;
          z-index: 1;
        }

        .showcase-shell {
          width: min(100%, 1480px);
          margin: 0 auto;
          padding-left: clamp(20px, 3vw, 36px);
          padding-right: clamp(20px, 3vw, 36px);
        }

        .showcase-header {
          position: sticky;
          top: 0;
          z-index: 40;
          border-bottom: 1px solid rgba(245, 236, 227, 0.06);
          background: rgba(6, 6, 6, 0.76);
          backdrop-filter: blur(16px);
        }

        .showcase-header-shell {
          width: min(100%, 1480px);
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          align-items: center;
          gap: 16px;
          padding: 18px clamp(18px, 3vw, 40px);
        }

        .showcase-header-side {
          display: flex;
          align-items: center;
          gap: clamp(16px, 2vw, 28px);
        }

        .showcase-header-side-right {
          justify-content: flex-end;
        }

        .showcase-nav-link {
          color: var(--showcase-text-soft);
          text-decoration: none;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          transition: color 180ms ease;
        }

        .showcase-nav-link:hover,
        .showcase-nav-link.is-active {
          color: var(--showcase-text);
        }

        .showcase-wordmark {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .showcase-wordmark-image {
          width: clamp(120px, 12vw, 164px);
          height: auto;
        }

        .showcase-hero {
          padding-top: clamp(44px, 7vw, 88px);
          padding-bottom: clamp(36px, 5vw, 56px);
        }

        .showcase-hero-copy {
          display: grid;
          gap: clamp(24px, 3vw, 34px);
          padding-top: clamp(10px, 2vw, 18px);
          padding-bottom: clamp(56px, 8vw, 90px);
          animation: showcaseRise 720ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .showcase-guide-strip {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 18px;
          align-items: center;
          padding: 14px 0 18px;
          border-top: 1px solid var(--showcase-line);
          border-bottom: 1px solid var(--showcase-line);
          color: var(--showcase-text-muted);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.74rem;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .showcase-guide-strip span {
          display: block;
        }

        .showcase-guide-strip span:nth-child(2),
        .showcase-guide-strip span:nth-child(3),
        .showcase-guide-strip span:nth-child(4) {
          text-align: center;
        }

        .showcase-guide-strip span:nth-child(5) {
          text-align: right;
        }

        .showcase-title-wrap {
          display: flex;
          justify-content: center;
        }

        .showcase-title {
          margin: 0;
          max-width: 16ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(2.85rem, 5.55vw, 5.65rem);
          font-weight: 600;
          line-height: 0.94;
          letter-spacing: -0.055em;
          text-align: center;
        }

        .showcase-title span {
          color: rgba(245, 236, 227, 0.86);
        }

        .showcase-service-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(20px, 2vw, 28px);
          padding-top: clamp(10px, 2vw, 18px);
        }

        .showcase-service-card {
          display: grid;
          gap: 14px;
          padding: 22px 0 0;
          background: transparent;
          border-top: 1px solid var(--showcase-line-strong);
          min-height: 0;
          animation: showcaseRise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .showcase-service-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .showcase-service-index,
        .showcase-service-count {
          margin: 0;
          color: var(--showcase-text-muted);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.74rem;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .showcase-service-card h2 {
          margin: 0;
          max-width: none;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1.08rem, 1.18vw, 1.24rem);
          font-weight: 600;
          line-height: 1.15;
          letter-spacing: -0.03em;
        }

        .showcase-service-card p {
          margin: 0;
          color: var(--showcase-text-soft);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.92rem;
          font-weight: 400;
          line-height: 1.7;
        }

        .showcase-gallery-section {
          padding-top: clamp(34px, 5vw, 48px);
          padding-bottom: clamp(64px, 8vw, 96px);
        }

        .showcase-gallery-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 34px;
          padding-top: 12px;
          border-top: 1px solid var(--showcase-line);
          color: var(--showcase-text-muted);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .showcase-gallery-top p {
          margin: 0;
        }

        .showcase-gallery {
          column-count: 4;
          column-gap: 24px;
        }

        .showcase-card {
          display: inline-block;
          width: 100%;
          margin-bottom: 24px;
          break-inside: avoid;
          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.025),
              rgba(255, 255, 255, 0)
            ),
            var(--showcase-surface);
          border: 1px solid var(--showcase-line);
          overflow: hidden;
          transform: translateY(18px);
          opacity: 0;
          animation: showcaseCardReveal 680ms cubic-bezier(0.2, 0.8, 0.2, 1)
            forwards;
          animation-delay: calc(var(--card-index) * 55ms);
        }

        .showcase-card-media {
          position: relative;
          overflow: hidden;
          background: #0d0d0d;
        }

        .showcase-card-image {
          display: block;
          width: 100%;
          height: auto;
          object-fit: cover;
          transition:
            transform 320ms ease,
            filter 320ms ease;
        }

        .showcase-card:hover .showcase-card-image {
          transform: scale(1.02);
          filter: saturate(1.04);
        }

        .showcase-card-copy {
          display: grid;
          gap: 10px;
          padding: 16px 16px 18px;
          border-top: 1px solid rgba(245, 236, 227, 0.08);
        }

        .showcase-card-meta {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          color: var(--showcase-text-muted);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .showcase-card-meta span:last-child {
          text-align: right;
        }

        .showcase-card-copy h2 {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1.18rem, 1.35vw, 1.48rem);
          font-weight: 600;
          line-height: 1.02;
          letter-spacing: -0.04em;
        }

        .showcase-card-copy p {
          margin: 0;
          color: var(--showcase-text-soft);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.92rem;
          font-weight: 400;
          line-height: 1.62;
        }

        .showcase-cta-section {
          padding-bottom: clamp(56px, 8vw, 88px);
        }

        .showcase-cta-shell {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 28px;
          align-items: end;
          padding: clamp(28px, 4vw, 40px);
          border: 1px solid var(--showcase-line-strong);
          background:
            radial-gradient(
              circle at top right,
              rgba(158, 36, 31, 0.18),
              transparent 34%
            ),
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.03),
              rgba(255, 255, 255, 0)
            ),
            var(--showcase-surface);
        }

        .showcase-cta-title {
          margin: 0;
          max-width: 14ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(2.2rem, 4vw, 4rem);
          font-weight: 600;
          line-height: 0.94;
          letter-spacing: -0.06em;
        }

        .showcase-cta-title span {
          display: block;
          color: rgba(245, 236, 227, 0.82);
        }

        .showcase-cta-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .showcase-primary-link,
        .showcase-secondary-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 164px;
          padding: 13px 18px;
          border: 1px solid transparent;
          text-decoration: none;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          transition:
            transform 180ms ease,
            border-color 180ms ease,
            background 180ms ease,
            color 180ms ease;
        }

        .showcase-primary-link {
          background: var(--showcase-text);
          color: #080808;
        }

        .showcase-secondary-link {
          border-color: var(--showcase-line-strong);
          color: var(--showcase-text);
        }

        .showcase-primary-link:hover,
        .showcase-secondary-link:hover {
          transform: translateY(-1px);
        }

        .showcase-secondary-link:hover {
          background: rgba(255, 255, 255, 0.04);
        }

        @keyframes showcaseRise {
          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes showcaseCardReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1180px) {
          .showcase-guide-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .showcase-guide-strip span:nth-child(2n) {
            text-align: right;
          }

          .showcase-guide-strip span:nth-child(2n + 1) {
            text-align: left;
          }

          .showcase-service-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .showcase-gallery {
            column-count: 3;
          }
        }

        @media (max-width: 900px) {
          .showcase-header-shell {
            grid-template-columns: 1fr auto;
            grid-template-areas:
              "brand brand"
              "left right";
            row-gap: 14px;
          }

          .showcase-wordmark {
            grid-area: brand;
            justify-content: flex-start;
          }

          .showcase-header-side-left {
            grid-area: left;
          }

          .showcase-header-side-right {
            grid-area: right;
          }

          .showcase-cta-shell {
            grid-template-columns: 1fr;
          }

          .showcase-gallery {
            column-count: 2;
          }

          .showcase-cta-actions {
            justify-content: flex-start;
          }
        }

        @media (max-width: 640px) {
          .showcase-header-shell {
            padding-top: 16px;
            padding-bottom: 16px;
          }

          .showcase-header-side {
            gap: 14px;
            flex-wrap: wrap;
          }

          .showcase-nav-link {
            font-size: 0.72rem;
          }

          .showcase-hero {
            padding-top: 28px;
          }

          .showcase-title {
            max-width: 12ch;
            font-size: clamp(2.5rem, 12vw, 4.15rem);
          }

          .showcase-guide-strip {
            grid-template-columns: 1fr;
            gap: 10px;
            padding-top: 12px;
            padding-bottom: 14px;
          }

          .showcase-guide-strip span,
          .showcase-guide-strip span:nth-child(2n),
          .showcase-guide-strip span:nth-child(2n + 1),
          .showcase-guide-strip span:nth-child(4),
          .showcase-guide-strip span:nth-child(5) {
            text-align: left;
          }

          .showcase-service-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .showcase-service-card {
            min-height: auto;
          }

          .showcase-gallery-top {
            flex-direction: column;
            align-items: flex-start;
            margin-bottom: 18px;
          }

          .showcase-gallery {
            column-gap: 14px;
          }

          .showcase-card {
            margin-bottom: 14px;
          }

          .showcase-card-copy {
            gap: 9px;
            padding: 12px 12px 14px;
          }

          .showcase-card-meta {
            flex-direction: column;
            align-items: flex-start;
          }

          .showcase-card-meta span:last-child {
            text-align: left;
          }

          .showcase-primary-link,
          .showcase-secondary-link {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .showcase-hero-copy,
          .showcase-service-card,
          .showcase-card {
            animation: none;
            opacity: 1;
            transform: none;
          }

          .showcase-card-image,
          .showcase-primary-link,
          .showcase-secondary-link {
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}
