"use client";

import { FormEvent, useMemo, useState } from "react";

type FormState = {
  name: string;
  email: string;
  brand: string;
  launchWindow: string;
  scope: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  brand: "",
  launchWindow: "",
  scope: "",
  message: "",
};

const scopeOptions = [
  "Launch campaign",
  "Menu imagery",
  "Brand refresh",
  "Restaurant opening",
  "Ongoing content system",
];

export default function MobileReservation() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const subject = useMemo(() => {
    const parts = [form.brand, form.scope].filter(Boolean);
    return parts.length > 0 ? parts.join(" / ") : "Nomad commission inquiry";
  }, [form.brand, form.scope]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject,
          message: [
            form.message.trim(),
            form.brand ? `Brand: ${form.brand}` : "",
            form.launchWindow ? `Launch window: ${form.launchWindow}` : "",
            form.scope ? `Scope: ${form.scope}` : "",
          ]
            .filter(Boolean)
            .join("\n\n"),
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Unable to submit inquiry.");
      }

      setStatus("success");
      setFeedback("Inquiry sent. We will return with next steps.");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error ? error.message : "Unable to submit inquiry.",
      );
    }
  };

  return (
    <section className="mobile-reservation-root">
      <div className="mobile-reservation-shell">
        {/* Intro copy */}
        <div id="about" className="mobile-reservation-note">
          <p className="mobile-reservation-kicker">The Reservation</p>
          <h2 className="mobile-reservation-heading">
            Built for brands that need appetite translated into authority.
          </h2>
          <p className="mobile-reservation-copy">
            Nomad was shaped by culinary discipline, not by content trends. We work with launches, menus, hospitality groups, and F&B brands that need their visual language to feel precise, memorable, and expensive.
          </p>

          <div className="mobile-reservation-principles">
            <div>
              <span>Approach</span>
              <p>Chef-founded direction with editorial restraint.</p>
            </div>
            <div>
              <span>Best for</span>
              <p>Restaurants, products, launches, and hospitality systems.</p>
            </div>
            <div>
              <span>Expectation</span>
              <p>Clear brief, shared ambition, and taste with conviction.</p>
            </div>
          </div>
        </div>

        {/* Contact Form Card */}
        <div id="contact" className="mobile-reservation-card-wrap scroll-mt-20">
          <div className="mobile-reservation-card">
            <div className="mobile-reservation-card-top">
              <p className="mobile-reservation-card-kicker">Start a commission</p>
              <p className="mobile-reservation-card-caption">Tell us what needs to move.</p>
            </div>

            <form className="mobile-reservation-form" onSubmit={handleSubmit}>
              <label className="mobile-reservation-field">
                <span>Name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  required
                />
              </label>

              <label className="mobile-reservation-field">
                <span>Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  required
                />
              </label>

              <label className="mobile-reservation-field">
                <span>Brand</span>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      brand: event.target.value,
                    }))
                  }
                />
              </label>

              <label className="mobile-reservation-field">
                <span>Launch window</span>
                <input
                  type="text"
                  value={form.launchWindow}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      launchWindow: event.target.value,
                    }))
                  }
                  placeholder="e.g. Q3 2026"
                />
              </label>

              <label className="mobile-reservation-field">
                <span>Scope</span>
                <div className="mobile-select-wrap">
                  <select
                    value={form.scope}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        scope: event.target.value,
                      }))
                    }
                  >
                    <option value="">Select scope</option>
                    {scopeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </label>

              <label className="mobile-reservation-field mobile-reservation-field-message">
                <span>What needs to be remembered?</span>
                <textarea
                  value={form.message}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      message: event.target.value,
                    }))
                  }
                  rows={4}
                  required
                />
              </label>

              <div className="mobile-reservation-submit-row">
                <button
                  type="submit"
                  className="mobile-reservation-submit"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Sending..." : "Seal the brief"}
                </button>

                {feedback && (
                  <p
                    className={`mobile-reservation-feedback feedback-${status}`}
                    aria-live="polite"
                  >
                    {feedback}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .mobile-reservation-root {
          position: relative;
          background:
            radial-gradient(
              circle at top center,
              rgba(153, 27, 31, 0.1),
              transparent 45%
            ),
            #0a0909;
          color: #f3ede4;
          padding: 72px 0;
        }

        .mobile-reservation-shell {
          padding: 0 20px;
          display: flex;
          flex-direction: column;
          gap: 56px;
        }

        .mobile-reservation-note {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-reservation-kicker,
        .mobile-reservation-card-kicker {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.5);
        }

        .mobile-reservation-heading {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 2.2rem;
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.04em;
        }

        .mobile-reservation-copy {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.95rem;
          line-height: 1.45;
          color: rgba(243, 237, 228, 0.7);
        }

        .mobile-reservation-principles {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 10px;
        }

        .mobile-reservation-principles div {
          padding-top: 14px;
          border-top: 1px solid rgba(243, 237, 228, 0.08);
        }

        .mobile-reservation-principles span {
          display: block;
          margin-bottom: 4px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.4);
        }

        .mobile-reservation-principles p {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.9rem;
          line-height: 1.4;
          color: rgba(243, 237, 228, 0.7);
        }

        .mobile-reservation-card {
          background: #f2eee7;
          color: #121111;
          padding: 24px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        }

        .mobile-reservation-card-top {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 20px;
        }

        .mobile-reservation-card-kicker {
          color: rgba(18, 17, 17, 0.45);
        }

        .mobile-reservation-card-caption {
          margin: 0;
          font-family: "DM Serif Display", serif;
          font-size: 1.8rem;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .mobile-reservation-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-reservation-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .mobile-reservation-field span {
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(18, 17, 17, 0.5);
        }

        .mobile-reservation-field input,
        .mobile-reservation-field textarea,
        .mobile-reservation-field select {
          width: 100%;
          border: 0;
          border-bottom: 1px solid rgba(18, 17, 17, 0.15);
          background: transparent;
          padding: 8px 0;
          border-radius: 0;
          outline: none;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.95rem;
          color: #121111;
          transition: border-color 0.2s ease;
          appearance: none;
        }

        .mobile-reservation-field textarea {
          resize: vertical;
          min-height: 96px;
        }

        .mobile-select-wrap {
          position: relative;
          width: 100%;
        }

        .mobile-select-wrap::after {
          content: "";
          position: absolute;
          right: 4px;
          top: 50%;
          transform: translateY(-50%) rotate(45deg);
          width: 6px;
          height: 6px;
          border-right: 1.5px solid rgba(18, 17, 17, 0.5);
          border-bottom: 1.5px solid rgba(18, 17, 17, 0.5);
          pointer-events: none;
        }

        .mobile-reservation-field input:focus,
        .mobile-reservation-field textarea:focus,
        .mobile-reservation-field select:focus {
          border-bottom-color: #bb2026;
        }

        .mobile-reservation-submit-row {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 8px;
        }

        .mobile-reservation-submit {
          width: 100%;
          border: 0;
          background: linear-gradient(
            135deg,
            #bb2026 0%,
            #991b1f 52%,
            #6b0f14 100%
          );
          color: #f7f2ec;
          padding: 14px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          box-shadow: 0 8px 24px rgba(107, 15, 20, 0.2);
          -webkit-tap-highlight-color: transparent;
        }

        .mobile-reservation-submit:active {
          transform: scale(0.98);
        }

        .mobile-reservation-feedback {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.85rem;
          line-height: 1.4;
          text-align: center;
        }

        .feedback-success {
          color: #215b33;
        }

        .feedback-error {
          color: #bb2026;
        }
      `}</style>
    </section>
  );
}
