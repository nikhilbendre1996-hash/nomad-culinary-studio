"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

const socialLinks = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://www.linkedin.com/company/nomad-culinary-studio/", label: "LinkedIn" },
  { href: "https://in.pinterest.com/NomadCulinaryStudio/?actingBusinessId=1088393572354582502", label: "Pinterest" },
  { href: "https://www.instagram.com/chefnikhilb/", label: "Founder" },
];

export default function MobileFooter() {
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
    <footer id="footer" className="mobile-footer-root">
      {/* CTA Band */}
      <div className="mobile-footer-cta-band">
        <div className="mobile-footer-shell mobile-footer-cta-layout">
          <div className="mobile-footer-cta-copy">
            <h2 className="mobile-footer-cta-heading">
              <span className="cta-line-top">Have A Story To Tell?</span>
              <span className="cta-line-btn">
                <em>Let&apos;s Make It Happen.</em>
              </span>
            </h2>
          </div>

          <Link
            href={isHome ? "/#contact" : "/contact"}
            onClick={handleContactClick}
            className="mobile-footer-contact-link"
          >
            <span>Get in touch</span>
            <span className="contact-arrow">→</span>
            <span className="contact-underline" />
          </Link>
        </div>
      </div>

      {/* Dark Nav & Signature */}
      <div className="mobile-footer-dark">
        <div className="mobile-footer-shell mobile-footer-nav-layout">
          <div className="mobile-footer-nav-grid">
            {primaryLinks.flat().map((item) => (
              <Link key={item.href} href={item.href} className="mobile-footer-nav-link">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mobile-footer-social-row">
            {socialLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-footer-social-link"
              >
                <span>{item.label}</span>
                <span className="social-arrow">↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* Signature graphic - scaled compact for mobile */}
        <div className="mobile-footer-shell mobile-footer-signature-wrap">
          <div className="mobile-footer-signature">
            <span className="sig-word-left">NOMAD</span>
            <span className="sig-rail" />
            <span className="sig-word-right">STUDIO</span>
          </div>
        </div>

        {/* Legal links */}
        <div className="mobile-footer-shell mobile-footer-legal">
          <div className="legal-links">
            <Link href="/terms" className="legal-link">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="legal-link">
              Privacy Policy
            </Link>
          </div>
          <div className="legal-copyright">
            <span>
              All Rights Reserved © Nomad Culinary Studio {new Date().getFullYear()}.
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .mobile-footer-root {
          width: 100%;
          background: #080808;
          color: #121111;
        }

        .mobile-footer-shell {
          padding: 0 20px;
        }

        .mobile-footer-cta-band {
          background: #f2eee7;
          border-top: 1px solid rgba(18, 17, 17, 0.08);
          padding: 64px 0 56px;
        }

        .mobile-footer-cta-layout {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .mobile-footer-cta-heading {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin: 0;
          color: #121111;
        }

        .cta-line-top {
          font-family: "Rethink Sans", sans-serif;
          font-size: 2.3rem;
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.04em;
        }

        .cta-line-btn {
          align-self: flex-start;
          display: inline-flex;
          padding: 4px 8px 6px;
          background: linear-gradient(135deg, #991b1f 0%, #b51f25 100%);
          color: #f2eee7;
          box-shadow: 0 10px 24px rgba(153, 27, 31, 0.15);
        }

        .cta-line-btn em {
          font-family: "DM Serif Display", serif;
          font-size: 2.15rem;
          font-style: italic;
          font-weight: 400;
          line-height: 0.95;
        }

        .mobile-footer-contact-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          color: #121111;
          font-family: "Rethink Sans", sans-serif;
          font-size: 1.05rem;
          font-weight: 600;
          letter-spacing: -0.01em;
          text-decoration: none;
          position: relative;
          padding-bottom: 8px;
          -webkit-tap-highlight-color: transparent;
        }

        .contact-arrow {
          font-size: 1.5rem;
          line-height: 1;
        }

        .contact-underline {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1.5px;
          background: #121111;
        }

        .mobile-footer-contact-link:active .contact-arrow {
          transform: translateX(6px);
        }

        .mobile-footer-dark {
          background:
            radial-gradient(
              circle at top center,
              rgba(153, 27, 31, 0.08),
              transparent 45%
            ),
            #080808;
          color: rgba(242, 238, 231, 0.92);
          padding-top: 48px;
        }

        .mobile-footer-nav-layout {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-bottom: 24px;
        }

        .mobile-footer-nav-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          justify-items: center;
        }

        .mobile-footer-nav-link {
          color: rgba(242, 238, 231, 0.92);
          text-decoration: none;
          font-family: "Rethink Sans", sans-serif;
          font-size: 1.8rem;
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1;
          -webkit-tap-highlight-color: transparent;
          text-align: center;
        }

        .mobile-footer-social-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          border-top: 1px solid rgba(242, 238, 231, 0.08);
          padding-top: 18px;
          justify-items: center;
        }

        .mobile-footer-social-link {
          display: flex;
          align-items: center;
          gap: 4px;
          color: rgba(242, 238, 231, 0.65);
          text-decoration: none;
          font-family: "Rethink Sans", sans-serif;
          font-size: 1.3rem;
          font-weight: 600;
          -webkit-tap-highlight-color: transparent;
          text-align: center;
        }

        .social-arrow {
          font-size: 0.8rem;
          opacity: 0.6;
          margin-top: 0.1em;
        }

        .mobile-footer-signature-wrap {
          padding: 24px 20px;
        }

        .mobile-footer-signature {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
        }

        .sig-word-left,
        .sig-word-right {
          font-family: "Rethink Sans", sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
          letter-spacing: -0.05em;
          color: #f7f2ec;
        }

        .sig-rail {
          flex-grow: 1;
          height: 12px;
          background: linear-gradient(90deg, #b71f26, #6b0f14);
          border-radius: 2px;
        }

        .mobile-footer-legal {
          border-top: 1px solid rgba(242, 238, 231, 0.08);
          padding: 16px 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.78rem;
          color: rgba(242, 238, 231, 0.5);
        }

        .legal-links {
          display: flex;
          gap: 16px;
        }

        .legal-link {
          color: rgba(242, 238, 231, 0.7);
          text-decoration: none;
          -webkit-tap-highlight-color: transparent;
        }

        .legal-copyright {
          line-height: 1.3;
        }
      `}</style>
    </footer>
  );
}
