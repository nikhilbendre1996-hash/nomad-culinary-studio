"use client";

import Navbar from "@/components/layout/Navbar";
import MobileNavbar from "@/components/layout/MobileNavbar";
import Footer from "@/components/sections/Footer";
import MobileFooter from "@/components/sections/MobileFooter";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useState } from "react";
import { useAction } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function ContactPage() {
  const isMobile = useIsMobile();
  const sendEmail = useAction(api.contactActions.sendContactEmail);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setError("");
    try {
      const result = await sendEmail({
        name,
        email,
        message,
      });

      if (result.success) {
        setSuccess(true);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setError(result.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to submit message. Please try again.";
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {isMobile ? <MobileNavbar /> : <Navbar />}
      <main className="contact-root bg-black text-white selection:bg-white selection:text-black min-h-screen relative font-sans">
        {/* Showcase/Studio Camera Grid Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[100]">
          <div
            className="absolute inset-0"
            style={{
              opacity: 0.42,
              background: `repeating-linear-gradient(
                90deg,
                rgba(245, 236, 227, 0.12) 0,
                rgba(245, 236, 227, 0.12) 1px,
                transparent 1px,
                transparent 36px
              )`,
            }}
          />
        </div>

        {/* Hero & Form Section */}
        <section className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-32 pb-20">
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
            
            {/* Left Column: Headline & Info */}
            <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-36">
              <div>
                <span className="text-neutral-500 font-mono text-xs uppercase tracking-[0.25em] block mb-6">
                  [ Nomad Culinary Studio — Contact ]
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[0.95] tracking-tighter text-neutral-100 uppercase">
                  Let&apos;s Cook <br />
                  <span className="italic font-light text-neutral-400 block mt-2" style={{ fontFamily: "'DM Serif Display', serif", textTransform: "none" }}>
                    something up.
                  </span>
                </h1>
              </div>

              <div className="space-y-6 pt-6 border-t border-neutral-900 font-mono text-xs text-neutral-400 leading-relaxed">
                <div>
                  <div className="text-neutral-600 mb-1">{"// GENERAL INQUIRIES"}</div>
                  <a href="mailto:marketingncs@gmail.com" className="text-neutral-300 hover:text-white transition">
                    marketingncs@gmail.com
                  </a>
                </div>
                <div>
                  <div className="text-neutral-600 mb-1">{"// STUDIO LOCATION"}</div>
                  <p className="text-neutral-300">
                    Nomad Culinary Studio<br />
                    Mumbai, India
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 border border-neutral-900 bg-neutral-950/80 backdrop-blur-sm p-6 sm:p-10 rounded-none relative">
              {/* Corner accent lines mimicking viewfinder */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-neutral-700"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-neutral-700"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-neutral-700"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-neutral-700"></div>

              {success ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 border border-neutral-800 rounded-none flex items-center justify-center mx-auto text-neutral-400 font-mono text-xl animate-pulse">
                    ✓
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold uppercase tracking-tight font-mono">[ Brief Received ]</h3>
                    <p className="text-sm text-neutral-400 font-light max-w-sm mx-auto">
                      Thank you for reaching out. We have logged your request and our studio coordinator will be in touch shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setSuccess(false)}
                    className="font-mono text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {error && (
                    <div className="p-4 border border-red-900/50 bg-red-950/20 text-red-400 font-mono text-xs">
                      [ Error: {error} ]
                    </div>
                  )}

                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                      [ 01 // YOUR NAME ]
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="Enter your name"
                      className="w-full bg-neutral-900/50 border border-neutral-900 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-neutral-700 focus:bg-neutral-900 transition font-sans"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                      [ 02 // EMAIL ADDRESS ]
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="Enter your email"
                      className="w-full bg-neutral-900/50 border border-neutral-900 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-neutral-700 focus:bg-neutral-900 transition font-sans"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                      [ 03 // PROJECT DETAILS OR INQUIRY ]
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="Tell us about your brand, project scope, or culinary vision..."
                      className="w-full bg-neutral-900/50 border border-neutral-900 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-neutral-700 focus:bg-neutral-900 transition font-sans resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-white text-black font-mono text-xs uppercase tracking-[0.2em] font-semibold py-4 hover:bg-neutral-200 transition disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "[ SENDING BRIEF... ]" : "[ DISPATCH BRIEF ]"}
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>
      </main>
      {isMobile ? <MobileFooter /> : <Footer />}
    </>
  );
}
