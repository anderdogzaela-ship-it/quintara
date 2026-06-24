"use client";

import { useState } from "react";
import { calcLifePath, LIFE_PATH_MEANINGS } from "@/lib/numerology";
import { getSunSignFromDate, getChineseAnimal } from "@/lib/astrology";
import Link from "next/link";
import { Sparkles, Calendar, User, ArrowRight, CheckCircle2, Hash, Star, Sun } from "lucide-react";
import { DEMO_MODE } from "@/lib/demo-profile";

type Step = "birthdata" | "reveal";

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>("birthdata");
  const [birthDate, setBirthDate] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<{
    lifePath: number;
    sunSign: ReturnType<typeof getSunSignFromDate>;
    chineseAnimal: ReturnType<typeof getChineseAnimal>;
  } | null>(null);

  async function handleBirthData(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const year = parseInt(birthDate.split("-")[0]);
    const lifePath = calcLifePath(birthDate);
    const sunSign = getSunSignFromDate(birthDate);
    const chineseAnimal = getChineseAnimal(year);
    setProfile({ lifePath, sunSign, chineseAnimal });

    if (!DEMO_MODE) {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("profiles").upsert({
          id: user.id, display_name: name, birth_date: birthDate, life_path: lifePath,
          sun_sign: sunSign.sign, chinese_animal: chineseAnimal.animal, tier_level: 0, onboarding_complete: true,
        });
      }
    }
    setLoading(false);
    setStep("reveal");
  }

  const lifePathMeaning = profile ? LIFE_PATH_MEANINGS[profile.lifePath] : null;

  /* ── REVEAL STEP ── */
  if (step === "reveal" && profile && lifePathMeaning) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
        style={{ background: "linear-gradient(160deg, #07071C 0%, #0D0D2B 50%, #141442 100%)" }}>
        {/* Atmosphere */}
        <div className="fixed inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.10) 0%, transparent 68%)" }} />
        </div>

        <div className="relative z-10 w-full max-w-2xl">
          <Link href="/" className="flex items-center gap-2.5 justify-center mb-12">
            <div className="w-9 h-9 rounded-xl bg-gold-gradient flex items-center justify-center shadow-lg">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-[900] text-xl text-white">Quintara</span>
          </Link>

          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-gold-gradient flex items-center justify-center mx-auto mb-5 shadow-2xl animate-scale-in animate-pulse-gold">
              <Sparkles size={28} className="text-white" />
            </div>
            <h1 className="text-3xl font-[900] text-white mb-2" style={{ letterSpacing: "-0.03em" }}>
              Welcome, {name || "Seeker"}.
            </h1>
            <p style={{ color: "rgba(237,232,220,0.55)", fontSize: "0.9375rem" }}>
              Your cosmic profile has been revealed.
            </p>
          </div>

          {/* Three pillars */}
          <div className="grid md:grid-cols-3 gap-4 mb-5">
            <div className="card-dark p-5 text-center"
              style={{ borderColor: "rgba(200,144,10,0.30)" }}>
              <div className="text-4xl font-[900] mb-1" style={{ color: "#F5C040" }}>
                {profile.lifePath}
              </div>
              <div className="text-xs font-[700] uppercase tracking-wide mb-2"
                style={{ color: "rgba(237,232,220,0.45)" }}>Life Path</div>
              <div className="font-[800] text-white text-base mb-2">{lifePathMeaning.title}</div>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(237,232,220,0.50)" }}>
                {lifePathMeaning.summary.slice(0, 90)}...
              </p>
            </div>

            <div className="card-dark p-5 text-center"
              style={{ borderColor: "rgba(8,122,85,0.35)" }}>
              <div className="text-4xl mb-1">{profile.sunSign.symbol}</div>
              <div className="text-xs font-[700] uppercase tracking-wide mb-2"
                style={{ color: "rgba(237,232,220,0.45)" }}>Sun Sign</div>
              <div className="font-[800] text-white text-base mb-1">{profile.sunSign.sign}</div>
              <div className="text-xs mb-2" style={{ color: "rgba(237,232,220,0.40)" }}>
                {profile.sunSign.element} — {profile.sunSign.quality}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(237,232,220,0.50)" }}>
                {profile.sunSign.summary.slice(0, 80)}...
              </p>
            </div>

            <div className="card-dark p-5 text-center">
              <div className="text-4xl mb-1">{profile.chineseAnimal.symbol}</div>
              <div className="text-xs font-[700] uppercase tracking-wide mb-2"
                style={{ color: "rgba(237,232,220,0.45)" }}>Chinese Animal</div>
              <div className="font-[800] text-white text-base mb-1">{profile.chineseAnimal.animal}</div>
              <div className="text-xs mb-2" style={{ color: "rgba(237,232,220,0.40)" }}>
                {profile.chineseAnimal.element} energy
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(237,232,220,0.50)" }}>
                {profile.chineseAnimal.summary.slice(0, 80)}...
              </p>
            </div>
          </div>

          {/* Domains */}
          <div className="card-dark p-5 mb-6"
            style={{ borderColor: "rgba(200,144,10,0.20)" }}>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={14} style={{ color: "#18D498" }} />
              <span className="text-xs font-[800] uppercase tracking-wide"
                style={{ color: "rgba(237,232,220,0.65)" }}>Your path opens in these domains first</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {lifePathMeaning.domains.map((domain: string) => (
                <span key={domain} className="badge badge-gold-dark">{domain}</span>
              ))}
            </div>
          </div>

          <Link href="/dashboard" className="btn-gold w-full justify-center text-base">
            Enter Your Dashboard
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    );
  }

  /* ── BIRTH DATA STEP ── */
  return (
    <div className="min-h-screen flex" style={{ background: "#FAFAF8" }}>
      {/* Left decorative */}
      <div className="hidden lg:flex lg:w-2/5 relative overflow-hidden items-center justify-center p-14"
        style={{ background: "linear-gradient(160deg, #07071C 0%, #0D0D2B 50%, #141442 100%)" }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.18) 0%, transparent 65%)" }} />
          <div className="absolute -bottom-20 -left-12 w-56 h-56 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(8,122,85,0.14) 0%, transparent 65%)" }} />
        </div>
        <div className="relative z-10 max-w-xs text-center">
          <div className="w-16 h-16 rounded-2xl bg-gold-gradient flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse-gold">
            <Star size={26} className="text-white" />
          </div>
          <h2 className="text-2xl font-[900] text-white mb-4" style={{ letterSpacing: "-0.03em" }}>
            Three systems. One you.
          </h2>
          <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(237,232,220,0.58)" }}>
            Enter your birth date and Quintara instantly calculates your Life Path,
            Sun sign, and Chinese animal — three windows into the same soul.
          </p>
          <div className="space-y-3">
            {[
              { Icon: Hash,  label: "Life Path Numerology", color: "#C8900A" },
              { Icon: Star,  label: "Western Astrology",    color: "#E2A820" },
              { Icon: Sun,   label: "Chinese Astrology",    color: "#0FA877" },
            ].map((s) => (
              <div key={s.label} className="card-dark flex items-center gap-3 px-4 py-3 text-left"
                style={{ borderRadius: "0.875rem" }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${s.color}20` }}>
                  <s.Icon size={15} style={{ color: s.color }} />
                </div>
                <span className="font-[600] text-sm" style={{ color: "rgba(237,232,220,0.80)" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-12 py-12"
        style={{ background: "linear-gradient(160deg, #FAFAF8 0%, #F4EEE5 100%)" }}>
        <div className="w-full max-w-[420px]">
          <Link href="/" className="flex items-center gap-2.5 mb-10">
            <div className="w-8 h-8 rounded-xl bg-gold-gradient flex items-center justify-center">
              <Sparkles size={15} className="text-white" />
            </div>
            <span className="font-[900] text-xl text-charcoal">Quintara</span>
          </Link>

          <h1 className="text-[1.75rem] font-[900] text-charcoal mb-1.5" style={{ letterSpacing: "-0.03em" }}>
            Reveal your cosmic profile
          </h1>
          <p className="text-sm mb-8" style={{ color: "#8A7C6E" }}>
            Your birth date is the key. We calculate your three-system profile instantly.
          </p>

          <form onSubmit={handleBirthData} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-xs font-[800] uppercase tracking-widest mb-2.5"
                style={{ color: "#6B5E52" }}>
                Your Name
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 w-8 h-8 rounded-xl flex items-center justify-center pointer-events-none flex-shrink-0"
                  style={{ background: "rgba(200,144,10,0.12)" }}>
                  <User size={15} style={{ color: "#C8900A" }} />
                </div>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: "3.75rem", background: "#FFFFFF" }}
                  placeholder="How shall we call you?"
                  autoComplete="name" />
              </div>
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs font-[800] uppercase tracking-widest mb-2.5"
                style={{ color: "#6B5E52" }}>
                Date of Birth
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 w-8 h-8 rounded-xl flex items-center justify-center pointer-events-none flex-shrink-0"
                  style={{ background: "rgba(200,144,10,0.12)" }}>
                  <Calendar size={15} style={{ color: "#C8900A" }} />
                </div>
                <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)}
                  required max="2010-01-01" min="1900-01-01"
                  className="input-field"
                  style={{ paddingLeft: "3.75rem", background: "#FFFFFF", colorScheme: "light" }} />
              </div>
              <p className="text-xs mt-2 flex items-center gap-1.5" style={{ color: "#8A7C6E" }}>
                <CheckCircle2 size={11} style={{ color: "#0FA877" }} />
                Used only to calculate your profile. Never shared.
              </p>
            </div>

            <button type="submit" disabled={loading || !birthDate}
              className="btn-gold w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              style={{ padding: "1rem 1.5rem", fontSize: "0.9375rem", marginTop: "0.5rem" }}>
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Calculating...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Reveal My Profile
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
