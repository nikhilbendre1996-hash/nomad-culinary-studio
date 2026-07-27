"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import TransitionLink from "@/components/layout/TransitionLink";
import MobileNavbar from "@/components/layout/MobileNavbar";
import Footer from "@/components/sections/Footer";
import MobileFooter from "@/components/sections/MobileFooter";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState, useEffect } from "react";
import { useLenis } from "lenis/react";

// Safe slug generator replacing special characters like '&'
const getServiceSlug = (name: string) => {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export default function ShowcasePage() {
  const isMobile = useIsMobile();
  const lenis = useLenis();
  
  // Dynamic queries from Convex backend
  const services = useQuery(api.showcase.listServices, {});
  const items = useQuery(api.showcase.listItems, {});

  const [activeServiceId, setActiveServiceId] = useState<string>("");

  // Smooth scroll handler
  const scrollToSection = (slug: string) => {
    // Normalize/sanitize slug to ensure it doesn't contain characters like '&' that crash querySelector/Lenis
    const safeSlug = slug
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const headerOffset = isMobile ? 120 : 160;
    if (lenis) {
      try {
        lenis.scrollTo("#" + safeSlug, {
          offset: -headerOffset,
          duration: 1.2,
        });
      } catch (e) {
        console.error("Lenis scroll failed, falling back to standard scroll:", e);
        const element = document.getElementById(safeSlug);
        if (element) {
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }
    } else {
      const element = document.getElementById(safeSlug);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  };

  // Scroll spy observer to highlight active tab
  useEffect(() => {
    if (!services || services.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveServiceId(visible.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0.1,
      }
    );

    services.forEach((service) => {
      const id = getServiceSlug(service.name);
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [services, items]);

  // Loading state
  if (services === undefined || items === undefined) {
    return (
      <div className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center font-sans">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-neutral-400 text-xs tracking-widest uppercase">Curation Archive Loading</p>
        </div>
      </div>
    );
  }

  return (
    <>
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
                <TransitionLink href="/studio" className="showcase-nav-link">
                  Studio
                </TransitionLink>
                <TransitionLink href="/showcase" className="showcase-nav-link is-active">
                  Showcase
                </TransitionLink>
              </div>

              <TransitionLink
                href="/"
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
              </TransitionLink>

              <div className="showcase-header-side showcase-header-side-right">
                <TransitionLink href="/contact" className="showcase-nav-link">
                  Contact
                </TransitionLink>
                <TransitionLink href="/about" className="showcase-nav-link">
                  About
                </TransitionLink>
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
                  <span
                    key={service._id}
                    onClick={() => scrollToSection(getServiceSlug(service.name))}
                    style={{ cursor: "pointer" }}
                  >
                    {service.name}
                  </span>
                ))}
              </div>

              <div className="showcase-title-wrap">
                <h1 className="showcase-title">
                  Frames built for appetite, <span>conversion, and recall.</span>
                </h1>
              </div>
            </div>

            <div className="showcase-service-grid">
              {services.map((service, index) => {
                const serviceItems = items.filter((item) => item.serviceId === service._id);
                return (
                  <article
                    key={service._id}
                    className="showcase-service-card"
                    onClick={() => scrollToSection(getServiceSlug(service.name))}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="showcase-service-meta">
                      <p className="showcase-service-index">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <span className="showcase-service-count">
                        {String(serviceItems.length).padStart(2, "0")} selections
                      </span>
                    </div>
                    <h2>{service.name}</h2>
                    <p>{service.note}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="showcase-gallery-section">
          <div className="showcase-shell">
            <div className="showcase-gallery-top">
              <p>Project archive</p>
              <p>
                {String(items.length).padStart(2, "0")} selected frames
              </p>
            </div>

            <div className="showcase-gallery-layout-wrapper">
              {/* Sticky Sub-Navigation Bar for Showcase lanes */}
              <nav className="showcase-subnav">
                {services.map((service) => {
                  const id = getServiceSlug(service.name);
                  const isActive = activeServiceId === id;
                  return (
                    <button
                      key={service._id}
                      onClick={() => scrollToSection(id)}
                      className={`showcase-subnav-btn ${isActive ? "is-active" : ""}`}
                    >
                      {service.name}
                    </button>
                  );
                })}
              </nav>

              <div className="showcase-lanes">
                {services.map((service, serviceIndex) => {
                  const serviceItems = items.filter((item) => item.serviceId === service._id);
                  const id = getServiceSlug(service.name);

                  return (
                    <div
                      key={service._id}
                      id={id}
                      className="showcase-lane"
                    >
                      <header className="showcase-lane-header">
                        <div className="showcase-lane-meta">
                          <span className="showcase-lane-index">{String(serviceIndex + 1).padStart(2, "0")}</span>
                          <h2 className="showcase-lane-title">{service.name}</h2>
                        </div>
                        <p className="showcase-lane-desc">{service.note}</p>
                      </header>

                      {serviceItems.length === 0 ? (
                        <div className="showcase-empty-lane">
                          <p>Curation in progress for this service lane. Additional selections coming soon.</p>
                        </div>
                      ) : (
                        <div
                          className="showcase-gallery"
                          role="list"
                          aria-label={`Nomad Culinary Studio showcase gallery for ${service.name}`}
                        >
                          {serviceItems.map((item, itemIndex) => (
                            <article
                              key={item._id}
                              role="listitem"
                              className="showcase-card"
                              style={{ "--card-index": itemIndex } as CSSProperties}
                            >
                              <div className="showcase-card-media">
                                {item.imageUrl && (
                                  <Image
                                    src={item.imageUrl}
                                    alt={`${service.name} project image titled ${item.title}`}
                                    fill
                                    sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw"
                                    className="showcase-card-image"
                                    priority={serviceIndex === 0 && itemIndex < 3}
                                  />
                                )}
                              </div>

                              <div className="showcase-card-copy">
                                <div className="showcase-card-meta">
                                  <span>{String(itemIndex + 1).padStart(2, "0")}</span>
                                  <span>{service.name}</span>
                                </div>

                                <h2>{item.title}</h2>
                                {item.note && <p>{item.note}</p>}
                              </div>
                            </article>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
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
              <TransitionLink href="/contact" className="showcase-primary-link">
                Start a project
              </TransitionLink>
              <TransitionLink href="/" className="showcase-secondary-link">
                Back to studio
              </TransitionLink>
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
            grid-template-columns: repeat(6, minmax(0, 1fr));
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
            text-align: center;
            transition: color 180ms ease;
          }

          .showcase-guide-strip span:hover {
            color: var(--showcase-text);
          }

          .showcase-guide-strip span:first-child {
            text-align: left;
          }

          .showcase-guide-strip span:last-child {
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
            grid-template-columns: repeat(3, minmax(0, 1fr));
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
            transition: border-color 180ms ease;
          }

          .showcase-service-card:hover {
            border-top-color: var(--showcase-text);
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
            text-transform: uppercase;
          }

          .showcase-service-card p {
            margin: 0;
            color: var(--showcase-text-soft);
            font-family: "Rethink Sans", sans-serif;
            font-size: 0.92rem;
            font-weight: 400;
            line-height: 1.7;
          }

          .showcase-gallery-layout-wrapper {
            display: grid;
            grid-template-columns: 280px 1fr;
            gap: clamp(32px, 5vw, 64px);
            align-items: start;
          }

          .showcase-subnav {
            position: sticky;
            top: 120px; /* Floating gap below main header on desktop */
            z-index: 35 !important;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 8px;
            background: rgba(16, 16, 15, 0.75);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(245, 236, 227, 0.08);
            border-radius: 24px; /* Squircle card */
            padding: 16px;
            box-shadow: 0 16px 36px -12px rgba(0, 0, 0, 0.7);
            pointer-events: auto !important;
          }

          .showcase-subnav-btn {
            background: transparent;
            border: none;
            color: var(--showcase-text-muted);
            font-family: "Rethink Sans", sans-serif;
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            cursor: pointer;
            text-align: left;
            padding: 12px 18px;
            border-radius: 12px;
            transition:
              color 180ms ease,
              background 180ms ease;
            pointer-events: auto !important;
            line-height: 1.3;
            white-space: normal;
            flex-shrink: 0; /* Prevent buttons from shrinking/squeezing in flex containers */
          }

          .showcase-subnav-btn:hover {
            color: var(--showcase-text);
            background: rgba(255, 255, 255, 0.02);
          }

          .showcase-subnav-btn.is-active {
            color: #060606;
            background: var(--showcase-text);
          }

          .showcase-gallery-section {
            padding-top: clamp(60px, 8vw, 100px); /* Space for header alignment */
            padding-bottom: clamp(64px, 8vw, 96px);
          }

          .showcase-gallery-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            margin-bottom: 32px; /* Tighter margin below Project Archive */
            padding-top: 12px;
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

          .showcase-lanes {
            display: flex;
            flex-direction: column;
            gap: clamp(60px, 8vw, 120px);
          }

          .showcase-lane {
            scroll-margin-top: 160px; /* Highlights lane nicely below subnav */
            display: grid;
            gap: clamp(24px, 4vw, 38px);
          }

          .showcase-lane-header {
            display: grid;
            grid-template-columns: 1fr 2fr;
            gap: clamp(16px, 3vw, 40px);
            align-items: start;
            padding-bottom: 20px;
            border-bottom: 1px solid var(--showcase-line);
          }

          .showcase-lane-meta {
            display: flex;
            align-items: baseline;
            gap: 16px;
          }

          .showcase-lane-index {
            color: var(--showcase-accent);
            font-family: "Rethink Sans", sans-serif;
            font-size: clamp(1.2rem, 2vw, 2.2rem);
            font-weight: 600;
          }

          .showcase-lane-title {
            margin: 0;
            font-family: "Rethink Sans", sans-serif;
            font-size: clamp(1.5rem, 2.5vw, 2.8rem);
            font-weight: 600;
            line-height: 1.0;
            letter-spacing: -0.04em;
            text-transform: uppercase;
          }

          .showcase-lane-desc {
            margin: 0;
            color: var(--showcase-text-soft);
            font-family: "Rethink Sans", sans-serif;
            font-size: clamp(0.9rem, 1.1vw, 1.18rem);
            line-height: 1.6;
            max-width: 54ch;
          }

          .showcase-empty-lane {
            padding: clamp(30px, 5vw, 60px) 24px;
            text-align: center;
            background: rgba(255, 255, 255, 0.01);
            border: 1px dashed var(--showcase-line);
            color: var(--showcase-text-muted);
            font-family: "Rethink Sans", sans-serif;
            font-size: 0.95rem;
            font-style: italic;
          }

          .showcase-gallery {
            column-count: 3;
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
            aspect-ratio: 4 / 5;
            overflow: hidden;
            background: #0d0d0d;
          }

          .showcase-card-image {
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
              grid-template-columns: repeat(3, minmax(0, 1fr));
              gap: 12px;
            }

            .showcase-guide-strip span {
              text-align: center !important;
            }

            .showcase-service-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .showcase-gallery {
              column-count: 2;
            }

            .showcase-lane-header {
              grid-template-columns: 1fr;
              gap: 12px;
            }
          }

          @media (max-width: 1023px) {
            .showcase-gallery-layout-wrapper {
              display: block;
              margin-top: 24px;
            }

            .showcase-subnav {
              position: sticky;
              top: 78px; /* Sticks below mobile fixed navbar */
              z-index: 35 !important;
              width: fit-content;
              margin: 0 auto 36px;
              max-width: 90vw;
              flex-direction: row;
              align-items: center;
              border-radius: 9999px;
              padding: 6px 8px 10px; /* Extra bottom padding for scrollbar spacing */
              overflow-x: auto;
              scrollbar-width: auto;
              box-shadow: 0 12px 28px -8px rgba(0, 0, 0, 0.6);
            }

            .showcase-subnav::-webkit-scrollbar {
              height: 3px;
            }

            .showcase-subnav::-webkit-scrollbar-track {
              background: transparent;
            }

            .showcase-subnav::-webkit-scrollbar-thumb {
              background: rgba(245, 236, 227, 0.16);
              border-radius: 9999px;
            }

            .showcase-subnav::-webkit-scrollbar-thumb:hover {
              background: rgba(245, 236, 227, 0.3);
            }

            .showcase-subnav-btn {
              width: auto;
              text-align: center;
              padding: 8px 18px;
              border-radius: 9999px;
              white-space: nowrap;
            }

            .showcase-subnav-btn:hover {
              background: transparent;
            }

            .showcase-subnav-btn.is-active {
              color: #060606;
              background: var(--showcase-text);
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
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 10px;
              padding-top: 12px;
              padding-bottom: 14px;
            }

            .showcase-guide-strip span {
              text-align: center !important;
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
              column-count: 1;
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

            .showcase-lane {
              scroll-margin-top: 130px;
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
      {isMobile ? <MobileFooter /> : <Footer />}
    </>
  );
}
