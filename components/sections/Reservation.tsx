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

export default function Reservation() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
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
    <section className="reservation-root">
      <div className="reservation-shell">
        <div id="about" className="reservation-note">
          <p className="reservation-kicker">The Reservation</p>
          <h2 className="reservation-heading">
            Built for brands that need appetite translated into authority.
          </h2>
          <p className="reservation-copy">
            Nomad was shaped by culinary discipline, not by content trends. We
            work with launches, menus, hospitality groups, and F&B brands that
            need their visual language to feel precise, memorable, and
            expensive.
          </p>

          <div className="reservation-principles">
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

        <div id="contact" className="reservation-card-wrap scroll-mt-24">
          <div className="reservation-card">
            <div className="reservation-card-top">
              <p className="reservation-card-kicker">Start a commission</p>
              <p className="reservation-card-caption">
                Tell us what needs to move.
              </p>
            </div>

            <form className="reservation-form" onSubmit={handleSubmit}>
              <label className="reservation-field">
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

              <label className="reservation-field">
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

              <label className="reservation-field">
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

              <div className="reservation-field reservation-field-split">
                <label>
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
                    placeholder="Q3 2026"
                  />
                </label>

                <label>
                  <span>Scope</span>
                  <select
                    value={form.scope}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        scope: event.target.value,
                      }))
                    }
                  >
                    <option value="">Select</option>
                    {scopeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="reservation-field reservation-field-message">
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

              <div className="reservation-submit-row">
                <button
                  type="submit"
                  className="reservation-submit"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Sending..." : "Seal the brief"}
                </button>

                <p
                  className={`reservation-feedback reservation-feedback-${status}`}
                  aria-live="polite"
                >
                  {feedback}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .reservation-root {
          position: relative;
          background:
            radial-gradient(
              circle at top center,
              rgba(153, 27, 31, 0.16),
              transparent 20%
            ),
            #0a0909;
          color: #f3ede4;
          overflow: hidden;
        }

        .reservation-shell {
          width: min(100%, 1480px);
          margin: 0 auto;
          padding: clamp(88px, 10vw, 136px) clamp(24px, 4vw, 48px);
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(320px, 0.95fr);
          gap: clamp(32px, 5vw, 88px);
          align-items: start;
        }

        .reservation-note {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .reservation-kicker,
        .reservation-card-kicker {
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.54);
        }

        .reservation-heading {
          margin: 0;
          max-width: 11ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(3rem, 5vw, 5.85rem);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.06em;
        }

        .reservation-copy {
          margin: 0;
          max-width: 34ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: clamp(1rem, 1.1vw, 1.14rem);
          line-height: 1.55;
          color: rgba(243, 237, 228, 0.72);
        }

        .reservation-principles {
          display: grid;
          gap: 18px;
          margin-top: 10px;
        }

        .reservation-principles div {
          padding-top: 16px;
          border-top: 1px solid rgba(243, 237, 228, 0.12);
        }

        .reservation-principles span {
          display: block;
          margin-bottom: 6px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(243, 237, 228, 0.48);
        }

        .reservation-principles p {
          margin: 0;
          max-width: 30ch;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.98rem;
          line-height: 1.5;
          color: rgba(243, 237, 228, 0.76);
        }

        .reservation-card-wrap {
          position: relative;
        }

        .reservation-card {
          background:
            radial-gradient(
              circle at top right,
              rgba(153, 27, 31, 0.08),
              transparent 28%
            ),
            #f2eee7;
          color: #121111;
          padding: clamp(28px, 3vw, 40px);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.58),
            0 26px 90px rgba(0, 0, 0, 0.28);
        }

        .reservation-card-top {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 24px;
        }

        .reservation-card-kicker {
          color: rgba(18, 17, 17, 0.48);
        }

        .reservation-card-caption {
          margin: 0;
          font-family: "DM Serif Display", serif;
          font-size: clamp(2.2rem, 3vw, 3.3rem);
          line-height: 0.96;
          letter-spacing: -0.04em;
        }

        .reservation-form {
          display: grid;
          gap: 18px;
        }

        .reservation-field,
        .reservation-field-split {
          display: grid;
          gap: 10px;
        }

        .reservation-field span,
        .reservation-field-split span {
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(18, 17, 17, 0.52);
        }

        .reservation-field input,
        .reservation-field textarea,
        .reservation-field-split input,
        .reservation-field-split select {
          width: 100%;
          border: 0;
          border-bottom: 1px solid rgba(18, 17, 17, 0.2);
          background: transparent;
          padding: 0 0 14px;
          border-radius: 0;
          outline: none;
          font-family: "Rethink Sans", sans-serif;
          font-size: 1rem;
          line-height: 1.5;
          color: #121111;
          transition: border-color 0.25s ease;
          appearance: none;
        }

        .reservation-field textarea {
          resize: vertical;
          min-height: 116px;
        }

        .reservation-field input:focus,
        .reservation-field textarea:focus,
        .reservation-field-split input:focus,
        .reservation-field-split select:focus {
          border-bottom-color: #991b1f;
        }

        .reservation-field-split {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .reservation-submit-row {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 10px;
        }

        .reservation-submit {
          width: fit-content;
          border: 0;
          background: linear-gradient(
            135deg,
            #bb2026 0%,
            #991b1f 52%,
            #6b0f14 100%
          );
          color: #f7f2ec;
          padding: 16px 28px;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.94rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            0 14px 35px rgba(107, 15, 20, 0.24);
        }

        .reservation-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            0 20px 45px rgba(107, 15, 20, 0.28);
        }

        .reservation-submit:disabled {
          cursor: wait;
          opacity: 0.82;
        }

        .reservation-feedback {
          min-height: 1.4em;
          margin: 0;
          font-family: "Rethink Sans", sans-serif;
          font-size: 0.92rem;
          line-height: 1.45;
        }

        .reservation-feedback-success {
          color: #215b33;
        }

        .reservation-feedback-error {
          color: #991b1f;
        }

        @media (max-width: 960px) {
          .reservation-shell {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .reservation-shell {
            padding-top: 72px;
            padding-bottom: 72px;
          }

          .reservation-field-split {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
