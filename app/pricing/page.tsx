"use client";

import { useState } from "react";
import { TIERS, type TierKey } from "@/lib/tiers";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { CheckCircle2, Sparkles, ArrowRight, Shield, Clock } from "lucide-react";

export default function PricingPage() {
  const [loading, setLoading] = useState<TierKey | null>(null);

  async function handleCheckout(tierKey: TierKey) {
    setLoading(tierKey);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tierKey }),
      });
      const data = await res.json();
      if (data.url) { window.location.href = data.url; }
      else { alert(data.error ?? "Something went wrong. Please try again."); }
    } finally {
      setLoading(null);
    }
  }

  const TIER_COLORS: Record<TierKey, string> = {
    seeker:          "#8A7C6E",
    initiate:        "#087A55",
    adept:           "#C8900A",
    master:          "#087A55",
    founding_tiger:  "#C8900A",
  };

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF8" }}>
      <Navbar variant="light" />

      {/* Hero */}
      <div className="relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #07071C 0%, #0D0D2B 60%, #141442 100%)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-20 right-0 w-96 h-96 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.14) 0%, transparent 62%)" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(8,122,85,0.10) 0%, transparent 65%)" }} />
        </div>
        <div className="pt-[4.5rem] pb-20 relative z-10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center py-16">
            <div className="animate-fade-up">
              <div className="badge badge-gold-dark mb-5">Pricing</div>
              <h1 className="section-title text-white mb-5">
                Five tiers.{" "}
                <span className="gold-text-bright">One sacred path.</span>
              </h1>
              <p className="text-lg leading-relaxed" style={{ color: "rgba(237,232,220,0.60)" }}>
                Begin free. Deepen when you are ready. The Founding Tiger tier closes at 888 members.
              </p>
            </div>
          </div>
        </div>
        <div aria-hidden>
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12">
            <path d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" fill="#FAFAF8" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">

        {/* Tier cards */}
        <div className="grid lg:grid-cols-5 gap-5 mb-16 items-start -mt-2">
          {TIERS.map((tier, i) => {
            const isFeatured = tier.key === "founding_tiger";
            const color = TIER_COLORS[tier.key];

            return (
              <div key={tier.key} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div
                  id={tier.key}
                  className={`rounded-2xl p-6 flex flex-col h-full relative ${
                    isFeatured ? "shadow-2xl" : "card bg-white"
                  }`}
                  style={isFeatured
                    ? { background: "linear-gradient(160deg, #07071C 0%, #141442 100%)", border: "1px solid rgba(200,144,10,0.38)" }
                    : {}}
                >
                  {isFeatured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold-gradient text-white text-xs font-[800] px-4 py-1.5 rounded-full whitespace-nowrap shadow-md">
                      888 Seats Only
                    </div>
                  )}

                  <div className="text-3xl mb-4">{tier.badge}</div>

                  <div className="text-xs font-[800] uppercase tracking-widest mb-2"
                    style={{ color: isFeatured ? "#18D498" : color }}>
                    {tier.name}
                  </div>

                  <div className="mb-4">
                    <span className="text-3xl font-[900]"
                      style={{ color: isFeatured ? "#FFFFFF" : "#1A1208" }}>
                      {tier.price}
                    </span>
                    <span className="text-xs ml-2"
                      style={{ color: isFeatured ? "rgba(237,232,220,0.45)" : "#8A7C6E" }}>
                      {tier.billing}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed mb-5"
                    style={{ color: isFeatured ? "rgba(237,232,220,0.62)" : "#4A4038" }}>
                    {tier.description}
                  </p>

                  <div className="space-y-2.5 mb-6 flex-1">
                    {tier.features.map((f) => (
                      <div key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 size={14} className="flex-shrink-0 mt-0.5"
                          style={{ color: isFeatured ? "#F5C040" : "#087A55" }} />
                        <span className="text-sm"
                          style={{ color: isFeatured ? "rgba(237,232,220,0.75)" : "#4A4038" }}>
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>

                  {tier.key === "seeker" ? (
                    <Link href="/auth?mode=signup"
                      className="flex items-center justify-center gap-2 text-sm font-[700] py-3 rounded-full transition-all"
                      style={{ border: `1.5px solid ${color}`, color }}>
                      Start Free
                      <ArrowRight size={14} />
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleCheckout(tier.key)}
                      disabled={loading === tier.key}
                      className={`w-full flex items-center justify-center gap-2 text-sm font-[700] py-3 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                        isFeatured ? "bg-gold-gradient text-white hover:opacity-90 shadow-md" : "text-white hover:opacity-90"
                      }`}
                      style={isFeatured ? {} : { background: color }}>
                      {loading === tier.key ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          Redirecting...
                        </>
                      ) : (
                        <>
                          <Sparkles size={13} />
                          {isFeatured ? "Claim Your Seat" : `Get ${tier.name}`}
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust signals */}
        <div className="animate-fade-up">
          <div className="rounded-2xl p-8 mb-16" style={{ background: "#F4EEE5" }}>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { icon: Shield,   title: "Secure Payments",     desc: "All payments processed securely via Stripe. Your card data never touches our servers." },
                { icon: Clock,    title: "Cancel Anytime",      desc: "Monthly tiers can be cancelled at any time. Access continues until the end of your billing period." },
                { icon: Sparkles, title: "Free Tier Forever",   desc: "The Seeker tier is always free. Your cosmic profile and 5 foundation lessons stay with you permanently." },
              ].map((t) => (
                <div key={t.title} className="card bg-white p-5 flex gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "#FDF0BA" }}>
                    <t.icon size={19} style={{ color: "#78350F" }} />
                  </div>
                  <div>
                    <div className="font-[800] text-charcoal text-sm mb-1.5">{t.title}</div>
                    <div className="text-stone text-xs leading-relaxed">{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <div className="animate-fade-up">
            <h2 className="text-3xl font-[900] text-charcoal text-center mb-10"
              style={{ letterSpacing: "-0.03em" }}>
              Common Questions
            </h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "Can I start for free?",
                a: "Yes. The Seeker tier is free forever. You get 5 foundation lessons, your complete cosmic profile, and community access. No credit card required." },
              { q: "What does personalized actually mean?",
                a: "Your birth date is used to calculate your Life Path number, Sun sign, and Chinese animal. These three points determine which domains open first and shape every Oracle response." },
              { q: "What is the Founding Tiger tier?",
                a: "A one-time payment of 888 euros for lifetime access to everything Quintara will ever build. 888 is intentional — triple abundance in numerology. When the 888 seats are filled, this tier closes permanently." },
              { q: "Can I cancel a monthly subscription?",
                a: "Yes, at any time. Access continues until the end of your billing period, then returns to the Seeker tier. Your progress and profile are never deleted." },
              { q: "What AI powers the Oracle?",
                a: "Claude by Anthropic, one of the most capable AI systems available. The Oracle receives your full cosmic profile so every answer is specific to you, not generic." },
            ].map(({ q, a }, i) => (
              <div key={q} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="card bg-white p-6"
                  style={{ borderLeft: "3px solid #C8900A" }}>
                  <h3 className="font-[800] text-charcoal mb-2">{q}</h3>
                  <p className="text-stone text-sm leading-relaxed">{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
