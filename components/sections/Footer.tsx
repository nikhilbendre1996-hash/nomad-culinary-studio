"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

const socialLinks = [
  { href: "https://www.instagram.com/nomadculinarystudio/?hl=en", label: "Instagram" },
  { href: "https://www.linkedin.com/company/nomad-culinary-studio/", label: "LinkedIn" },
  { href: "https://in.pinterest.com/NomadCulinaryStudio/?actingBusinessId=1088393572354582502", label: "Pinterest" },
  { href: "https://www.instagram.com/chefnikhilb/", label: "Founder" },
];

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const lenis = useLenis();

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo("#contact", {
          offset: 0,
          duration: 1.5,
        });
      } else {
        const contactEl = document.getElementById("contact");
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const primaryLinks = [
    [
      { href: "/studio", label: "Studio" },
      { href: "/showcase", label: "Showcase" },
    ],
    [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  ];

  return (
    <footer id="footer" className="footer-root">
      <div className="footer-cta-band">
        <div className="footer-shell footer-cta-layout">
          <div className="footer-cta-copy">
            <h2 className="footer-cta-heading">
              <span className="footer-cta-line footer-cta-line1">
                Have A Story To Tell?
              </span>
              <span className="footer-cta-line footer-cta-line2">
                <em>Let&apos;s Make It Happen.</em>
              </span>
            </h2>
          </div>

          <Link
            href={isHome ? "/#contact" : "/contact"}
            onClick={handleContactClick}
            className="footer-contact-link"
            data-cursor="open"
            data-cursor-text="Let's Talk"
          >
            <span className="footer-contact-copy">Get in touch</span>
            <span className="footer-contact-arrow" aria-hidden="true">
              →
            </span>
            <span className="footer-contact-line" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="footer-dark">
        <div className="footer-shell footer-nav-layout">
          {primaryLinks.map((column, index) => (
            <div key={index} className="footer-nav-col">
              {column.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="footer-nav-link"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}

          <div className="footer-nav-col footer-nav-social">
            {socialLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-nav-link"
              >
                <span>{item.label}</span>
                <span className="footer-external" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-shell footer-signature-wrap">
          <div className="footer-signature" aria-hidden="true">
            <span className="footer-signature-word footer-signature-word-left">
              NOMAD
            </span>
            <span className="footer-signature-rail" />
            <span className="footer-signature-word footer-signature-word-right">
              CULINARY
            </span>
          </div>
        </div>

        <div className="footer-shell footer-legal">
          <div className="footer-legal-left">
            <Link href="/terms" className="footer-legal-link">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="footer-legal-link">
              Privacy Policy
            </Link>
          </div>

          <div className="footer-legal-right">
            <span>
              All Rights Reserved © Nomad Culinary Studio{" "}
              {new Date().getFullYear()}.
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-root {
          --footer-paper: #f2eee7;
          --footer-ink: #121111;
          --footer-void: #080808;
          --footer-accent: #991b1f;
          --footer-accent-deep: #6b0f14;
          --footer-cream: rgba(242, 238, 231, 0.92);
          position: relative;
          width: 100%;
          overflow: hidden;
          background: var(--footer-void);
          color: var(--footer-ink);
        }

        .footer-shell {
          width: min(100%, 1480px);
          margin: 0 auto;
          padding-left: clamp(24px, 4vw, 48px);
          padding-right: clamp(24px, 4vw, 48px);
        }

        .footer-cta-band {
          background:
            radial-gradient(
              circle at top right,
              rgba(153, 27, 31, 0.07),
              transparent 32%
            ),
            var(--footer-paper);
          border-top: 1px solid rgba(18, 17, 17, 0.08);
        }

        .footer-cta-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(240px, 320px);
          align-items: end;
          gap: clamp(32px, 4vw, 72px);
          padding-top: clamp(88px, 10vw, 128px);
          padding-bottom: clamp(72px, 8vw, 108px);
        }

        .footer-cta-heading {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          margin: 0;
          letter-spacing: -0.05em;
          color: var(--footer-ink);
        }

        .footer-cta-line1 {
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(3.35rem, 6.5vw, 6.2rem);
          font-weight: 700;
          line-height: 0.9;
        }

        .footer-cta-line2 {
          display: inline-flex;
          align-items: center;
          padding: 0.1em 0.17em 0.15em;
          background: linear-gradient(
            135deg,
            var(--footer-accent) 0%,
            #b51f25 100%
          );
          color: var(--footer-paper);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.18),
            0 20px 45px rgba(107, 15, 20, 0.18);
        }

        .footer-cta-line2 em {
          font-family: "DM Serif Display", serif;
          font-size: clamp(3.2rem, 6.1vw, 5.85rem);
          font-style: italic;
          font-weight: 400;
          line-height: 0.9;
        }

        .footer-contact-link {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 20px 28px;
          color: var(--footer-ink);
          text-decoration: none;
          justify-self: end;
          width: min(100%, 260px);
        }

        .footer-contact-copy {
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1.02rem, 1vw, 1.18rem);
          font-weight: 600;
          letter-spacing: -0.02em;
        }

        .footer-contact-arrow {
          font-size: clamp(1.8rem, 2vw, 2.35rem);
          line-height: 1;
          transition: transform 0.35s ease;
        }

        .footer-contact-line {
          grid-column: 1 / -1;
          height: 1.5px;
          background: rgba(18, 17, 17, 0.84);
          transform-origin: left center;
          transition: transform 0.35s ease;
        }

        .footer-contact-link:hover .footer-contact-arrow {
          transform: translateX(8px);
        }

        .footer-contact-link:hover .footer-contact-line {
          transform: scaleX(1.04);
        }

        .footer-dark {
          background:
            radial-gradient(
              circle at top center,
              rgba(153, 27, 31, 0.1),
              transparent 34%
            ),
            var(--footer-void);
          color: var(--footer-cream);
        }

        .footer-nav-layout {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(24px, 4vw, 72px);
          padding-top: clamp(64px, 7vw, 92px);
          padding-bottom: clamp(40px, 5vw, 64px);
        }

        .footer-nav-col {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .footer-nav-social {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(12px, 1.5vw, 18px) clamp(20px, 3vw, 36px);
          align-items: start;
        }

        .footer-nav-social .footer-nav-link {
          font-size: clamp(1.4rem, 2.2vw, 2.3rem);
        }

        .footer-nav-link {
          display: inline-flex;
          align-items: flex-start;
          gap: 8px;
          width: fit-content;
          color: var(--footer-cream);
          text-decoration: none;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(2rem, 3.15vw, 3.3rem);
          font-weight: 700;
          letter-spacing: -0.05em;
          line-height: 0.92;
          transition:
            color 0.3s ease,
            transform 0.3s ease;
        }

        .footer-nav-link:hover {
          color: #ffffff;
          transform: translateX(6px);
        }

        .footer-external {
          margin-top: 0.08em;
          font-size: 0.36em;
          line-height: 1;
          opacity: 0.72;
        }

        .footer-signature-wrap {
          padding-top: clamp(24px, 4vw, 48px);
          padding-bottom: clamp(32px, 5vw, 64px);
        }

        .footer-signature {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: clamp(20px, 3vw, 48px);
          width: 100%;
          font-size: clamp(3rem, 9.2vw, 9rem); /* Set base font-size here so rail inherits and scales perfectly */
        }

        .footer-signature-word {
          font-family: "Rethink Sans", sans-serif;
          font-weight: 800;
          letter-spacing: -0.06em;
          line-height: 0.8;
          text-transform: uppercase;
          font-size: 1em; /* Inherits fluid parent's font-size perfectly */
          flex-shrink: 0;
          display: inline-block;
          padding: 0 0.05em; /* Prevents text-clip box clipping on end characters like 'D' and 'Y' */

          /* Gradients and background clipping for text sheen */
          background: linear-gradient(
            90deg,
            #f7f2ec 0%,
            #f7f2ec 35%,
            #b71f26 45%,
            #f7f2ec 55%,
            #f7f2ec 100%
          );
          background-size: 300% 100%;
          background-position: 100% 0;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textSheen 8s ease-in-out infinite;
        }

        .footer-signature-rail {
          position: relative;
          display: block;
          flex-grow: 1;
          height: 0.74em; /* Correctly scales to ~106px Cap-Height matching the text! */
          background: linear-gradient(
            135deg,
            #b71f26 0%,
            var(--footer-accent) 38%,
            var(--footer-accent-deep) 100%
          );
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            inset 0 -1px 0 rgba(0, 0, 0, 0.28),
            0 18px 50px rgba(0, 0, 0, 0.28);
          border-radius: 4px;
        }

        .footer-legal {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding-top: 18px;
          padding-bottom: 28px;
          border-top: 1px solid rgba(242, 238, 231, 0.12);
          color: rgba(242, 238, 231, 0.62);
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.82rem;
          letter-spacing: -0.01em;
        }

        .footer-legal-left {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .footer-legal-link {
          color: rgba(242, 238, 231, 0.78);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-legal-link:hover {
          color: #ffffff;
        }

        .footer-legal-right {
          text-align: right;
        }

        @keyframes textSheen {
          0%, 15% {
            background-position: 150% 0;
          }
          35%, 100% {
            background-position: -50% 0;
          }
        }

        @media (max-width: 1080px) {
          .footer-cta-layout {
            grid-template-columns: 1fr;
          }

          .footer-contact-link {
            justify-self: start;
          }

          .footer-nav-layout {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .footer-nav-social {
            grid-column: 1 / -1;
            margin-top: 10px;
          }


        }

        @media (max-width: 720px) {
          .footer-cta-layout {
            padding-top: 72px;
            padding-bottom: 64px;
          }

          .footer-cta-heading {
            gap: 8px;
          }

          .footer-cta-line1 {
            font-size: clamp(2.65rem, 13vw, 4.5rem);
          }

          .footer-cta-line2 em {
            font-size: clamp(2.55rem, 12vw, 4.2rem);
          }

          .footer-nav-layout {
            grid-template-columns: 1fr;
            gap: 26px;
            padding-top: 48px;
            padding-bottom: 32px;
          }

          .footer-nav-link {
            font-size: clamp(1.9rem, 10vw, 3rem);
          }

          .footer-nav-social {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .footer-nav-social .footer-nav-link {
            font-size: clamp(1.4rem, 6.5vw, 2.1rem);
          }

          .footer-signature-wrap {
            padding-bottom: 18px;
          }

          .footer-legal {
            flex-direction: column;
            align-items: flex-start;
            padding-bottom: 24px;
          }

          .footer-legal-right {
            text-align: left;
          }
        }
      `}</style>
    </footer>
  );
}
