import Link from "next/link";
import Image from "next/image";
import {
  Sparkles, ArrowRight, Hash, Sun, Star, Layers, Triangle,
  Zap, Wind, Moon, Network, ScrollText, FlaskConical,
  Feather, Gem, BookOpen, GitBranch, Dna, Eye,
  ChevronRight, Shield, Users, Clock, CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { TIERS } from "@/lib/tiers";

const SYSTEMS = [
  {
    icon: Hash,
    iconBg: "rgba(200,144,10,0.12)",
    iconColor: "#C8900A",
    label: "Life Path Numerology",
    desc: "Your birth date reduces to a master number that reveals the nature of your soul's journey — the gifts you arrived with and the lessons you came to embody.",
    badge: "Ancient Mathematics",
    badgeBg: "#FDF0BA",
    badgeText: "#78350F",
  },
  {
    icon: Sun,
    iconBg: "rgba(8,122,85,0.12)",
    iconColor: "#087A55",
    label: "Chinese Astrology",
    desc: "Your birth year places you within a sixty-year cycle. The animal you carry describes your relationship to power, time, and the social world in precise and often surprising ways.",
    badge: "5,000 Year Tradition",
    badgeBg: "#CCFAEC",
    badgeText: "#064E3B",
  },
  {
    icon: Star,
    iconBg: "rgba(200,144,10,0.12)",
    iconColor: "#C8900A",
    label: "Western Astrology",
    desc: "The Sun's position at your birth defines the archetype you are learning to embody. Your sign, element, and quality complete your unique cosmic fingerprint.",
    badge: "Planetary Wisdom",
    badgeBg: "#FDF0BA",
    badgeText: "#78350F",
  },
];

const DOMAIN_GRID = [
  { icon: Hash,         name: "Numerology",           color: "#C8900A" },
  { icon: Star,         name: "Western Astrology",    color: "#E2A820" },
  { icon: Sun,          name: "Chinese Astrology",    color: "#C8900A" },
  { icon: Layers,       name: "Tarot",                color: "#087A55" },
  { icon: Triangle,     name: "Sacred Geometry",      color: "#C8900A" },
  { icon: Zap,          name: "Chakras & Energy",     color: "#0FA877" },
  { icon: Wind,         name: "Meditation",           color: "#087A55" },
  { icon: Moon,         name: "Dream Interpretation", color: "#0FA877" },
  { icon: Network,      name: "Kabbalah",             color: "#E2A820" },
  { icon: ScrollText,   name: "Ancient Mysteries",    color: "#C8900A" },
  { icon: FlaskConical, name: "Alchemy",              color: "#C8900A" },
  { icon: Feather,      name: "Shamanism",            color: "#087A55" },
  { icon: Gem,          name: "Crystal Healing",      color: "#0FA877" },
  { icon: BookOpen,     name: "Akashic Records",      color: "#E2A820" },
  { icon: GitBranch,    name: "Human Design",         color: "#C8900A" },
  { icon: Dna,          name: "Gene Keys",            color: "#087A55" },
  { icon: Layers,       name: "I Ching",              color: "#0FA877" },
  { icon: ScrollText,   name: "Runes",                color: "#C8900A" },
  { icon: Sparkles,     name: "Angels & Guides",      color: "#E2A820" },
  { icon: Eye,          name: "Shadow Work",          color: "#087A55" },
];

const STATS = [
  { value: "100+", label: "Sacred Lessons" },
  { value: "20",   label: "Knowledge Domains" },
  { value: "888",  label: "Founding Seats" },
  { value: "3",    label: "Ancient Systems" },
];

const TESTIMONIALS = [
  {
    text: "The moment I saw my Life Path 7 profile I felt something unlock. Every lesson since has felt written for me specifically.",
    name: "Amara K.",
    role: "Founding Tiger Member",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&auto=format&fit=crop&q=80",
  },
  {
    text: "I have tried other platforms. None of them combined three systems the way Quintara does. The Oracle is unlike anything I have used.",
    name: "Lucas M.",
    role: "Adept Tier Member",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&auto=format&fit=crop&q=80",
  },
  {
    text: "Finding out I am a Dragon with a Life Path 8 explained so much about why I have always operated the way I do.",
    name: "Sofia R.",
    role: "Master Tier Member",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&auto=format&fit=crop&q=80",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#FAFAF8" }}>
      <Navbar variant="dark" />

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: "linear-gradient(160deg, #07071C 0%, #0D0D2B 50%, #141442 100%)" }}>

        {/* Cosmic atmosphere */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full animate-glow"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.22) 0%, transparent 62%)" }} />
          <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full animate-glow"
            style={{ background: "radial-gradient(circle, rgba(8,122,85,0.16) 0%, transparent 65%)", animationDelay: "1.5s" }} />
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.06) 0%, transparent 70%)" }} />
          <div className="absolute top-1/2 left-1/2 w-[900px] h-[900px] rounded-full -translate-x-1/2 -translate-y-1/2 border animate-cosmic-ring"
            style={{ borderColor: "rgba(200,144,10,0.07)" }} />
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full -translate-x-1/2 -translate-y-1/2 border animate-spin-rev"
            style={{ borderColor: "rgba(200,144,10,0.05)", animationDuration: "30s" }} />
          {[
            { top: "12%", left: "8%",  size: 2   }, { top: "28%", left: "22%", size: 1.5 },
            { top: "65%", left: "5%",  size: 2   }, { top: "78%", left: "18%", size: 1   },
            { top: "18%", right: "12%", size: 1.5 }, { top: "42%", right: "8%", size: 2  },
            { top: "72%", right: "22%", size: 1  }, { top: "88%", right: "15%", size: 1.5 },
            { top: "50%", left: "14%", size: 1   }, { top: "35%", right: "35%", size: 2  },
          ].map((s, i) => (
            <div key={i} className="absolute rounded-full animate-glow"
              style={{
                top: s.top, left: (s as { left?: string }).left, right: (s as { right?: string }).right,
                width: s.size, height: s.size, background: "rgba(245,192,64,0.60)",
                animationDelay: `${i * 0.4}s`, animationDuration: `${3 + i * 0.5}s`,
              }} />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Left */}
            <div className="text-center lg:text-left">
              <div className="animate-fade-up">
                <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full"
                  style={{ background: "rgba(200,144,10,0.12)", border: "1px solid rgba(200,144,10,0.30)", color: "#F5C040" }}>
                  <Sparkles size={12} />
                  <span style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Launching 8.8.2026 — Lion&apos;s Gate Portal
                  </span>
                </div>
              </div>

              <div className="animate-fade-up" style={{ animationDelay: "80ms" }}>
                <h1 className="display-title text-white mb-6">
                  Your path is written{" "}
                  <span className="gold-text-bright block">in the cosmos.</span>
                </h1>
              </div>

              <div className="animate-fade-up" style={{ animationDelay: "160ms" }}>
                <p className="mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed"
                  style={{ fontSize: "1.125rem", color: "rgba(237,232,220,0.72)", fontWeight: 500 }}>
                  Quintara unifies three ancient systems to build a knowledge path that is
                  uniquely yours. 100 lessons, 20 sacred domains, and an AI oracle that knows your full chart.
                </p>
              </div>

              <div className="animate-fade-up" style={{ animationDelay: "240ms" }}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                  <Link href="/onboarding" className="btn-gold">
                    <Sparkles size={17} />
                    Begin for Free
                  </Link>
                  <Link href="/pricing" className="btn-ghost">
                    View All Tiers
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="animate-fade-up" style={{ animationDelay: "320ms" }}>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 justify-center lg:justify-start">
                  {[
                    { icon: CheckCircle2, label: "Free to start" },
                    { icon: Shield,       label: "No credit card" },
                    { icon: Users,        label: "888 founding seats" },
                  ].map(({ icon: Icon, label }) => (
                    <span key={label} className="flex items-center gap-1.5 text-sm"
                      style={{ color: "rgba(200,144,10,0.85)", fontWeight: 600 }}>
                      <Icon size={15} style={{ color: "#E2A820" }} />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — profile card */}
            <div className="animate-scale-in" style={{ animationDelay: "120ms" }}>
              <div className="relative flex justify-center lg:justify-end mt-8 lg:mt-0">
                <div className="relative w-full max-w-sm">
                  <div className="card-dark p-7">
                    {/* Header with profile avatar */}
                    <div className="flex items-center gap-3 mb-6 pb-5"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.09)" }}>
                      <div className="relative flex-shrink-0">
                        <div className="w-11 h-11 rounded-xl overflow-hidden relative"
                          style={{ border: "2px solid rgba(200,144,10,0.45)" }}>
                          <Image
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=88&h=88&auto=format&fit=crop&q=80"
                            alt="Profile" fill className="object-cover" sizes="44px"
                          />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gold-gradient flex items-center justify-center shadow-md animate-pulse-gold">
                          <Sparkles size={9} className="text-white" />
                        </div>
                      </div>
                      <div>
                        <div className="font-[800] text-sm text-white">Your Cosmic Profile</div>
                        <div className="text-xs mt-0.5" style={{ color: "rgba(237,232,220,0.50)" }}>
                          Calculated from your birth date
                        </div>
                      </div>
                    </div>

                    {/* Three cosmic indicators — real image backgrounds */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      {[
                        {
                          value: "7", label: "Life Path", sub: "The Seeker",
                          color: "#F5C040",
                          gradient: "linear-gradient(to top, rgba(200,144,10,0.70) 0%, rgba(7,7,28,0.30) 100%)",
                          img: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=120&h=120&auto=format&fit=crop&q=80",
                        },
                        {
                          value: "♏", label: "Sun Sign", sub: "Scorpio",
                          color: "#18D498",
                          gradient: "linear-gradient(to top, rgba(8,122,85,0.70) 0%, rgba(7,7,28,0.30) 100%)",
                          img: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=120&h=120&auto=format&fit=crop&q=80",
                        },
                        {
                          value: "🐉", label: "Chinese", sub: "Dragon",
                          color: "#F5C040",
                          gradient: "linear-gradient(to top, rgba(120,53,15,0.65) 0%, rgba(7,7,28,0.30) 100%)",
                          img: "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=120&h=120&auto=format&fit=crop&q=80",
                        },
                      ].map((c) => (
                        <div key={c.label} className="rounded-2xl overflow-hidden relative"
                          style={{ background: "#0D0D2B", border: "1px solid rgba(255,255,255,0.12)" }}>
                          <Image
                            src={c.img} alt={c.label} fill
                            className="object-cover"
                            style={{ opacity: 0.45 }}
                            sizes="120px"
                          />
                          <div className="absolute inset-0" style={{ background: c.gradient }} />
                          <div className="relative z-10 p-4 text-center">
                            <div className="text-2xl font-[900] mb-1" style={{ color: c.color }}>
                              {c.value}
                            </div>
                            <div className="text-xs font-[700]" style={{ color: "rgba(237,232,220,0.68)" }}>{c.label}</div>
                            <div className="text-xs mt-0.5" style={{ color: "rgba(237,232,220,0.44)" }}>{c.sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl p-4 mb-5"
                      style={{ background: "rgba(200,144,10,0.10)", border: "1px solid rgba(200,144,10,0.20)" }}>
                      <div className="text-xs font-[800] mb-2.5 uppercase tracking-wide" style={{ color: "#F5C040" }}>
                        Your domains open first
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {["Kabbalah", "Shadow Work", "Akashic Records"].map((d) => (
                          <span key={d} className="badge badge-gold-dark" style={{ fontSize: "0.65rem" }}>{d}</span>
                        ))}
                      </div>
                    </div>

                    <Link href="/onboarding" className="btn-gold w-full justify-center"
                      style={{ padding: "0.75rem 1.5rem", fontSize: "0.875rem" }}>
                      Reveal Your Profile
                      <ArrowRight size={15} />
                    </Link>
                  </div>

                  {/* Floating badges */}
                  <div className="absolute -top-4 -right-4 rounded-2xl shadow-2xl px-4 py-3 animate-float"
                    style={{ background: "#FFFFFF", border: "1px solid #E5DFD3" }}>
                    <div className="flex items-center gap-2">
                      <Users size={13} style={{ color: "#087A55" }} />
                      <span className="text-xs font-[800] text-charcoal">888 founding seats</span>
                    </div>
                  </div>

                  <div className="absolute -bottom-4 -left-4 rounded-2xl shadow-2xl px-4 py-3 animate-float-delay bg-gold-gradient">
                    <div className="flex items-center gap-2">
                      <Clock size={13} className="text-white/80" />
                      <span className="text-xs font-[800] text-white">Launching 8.8.2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0" aria-hidden>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 lg:h-20">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#FAFAF8" />
          </svg>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────── */}
      <section className="pt-14 pb-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #C8900A 0%, #E2A820 50%, #F5C040 100%)" }}>
        <div className="absolute inset-0"
          style={{ background: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.06) 20px, rgba(255,255,255,0.06) 21px)" }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
            {STATS.map((s, i) => (
              <div key={s.label} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className={`text-center py-2 ${i < STATS.length - 1 ? "lg:border-r border-white/25" : ""}`}>
                  <div className="text-4xl lg:text-5xl font-[900] text-white mb-1.5">{s.value}</div>
                  <div className="text-sm font-[600] tracking-wide" style={{ color: "rgba(255,255,255,0.72)" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden>
          <svg viewBox="0 0 1440 44" preserveAspectRatio="none" className="w-full h-9 lg:h-11">
            <path d="M0,22 C360,44 1080,0 1440,22 L1440,44 L0,44 Z" fill="#FAFAF8" />
          </svg>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────── */}
      <section className="py-28 lg:py-36 relative" style={{ background: "#FAFAF8" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <div className="text-center mb-16">
              <div className="badge badge-forest mb-5">How It Works</div>
              <h2 className="section-title text-charcoal mb-5">Three steps to your sacred path</h2>
              <p className="text-stone text-lg max-w-xl mx-auto leading-relaxed">
                From account creation to your first personalized lesson in under five minutes.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mt-16">
            {[
              {
                step: "01",
                icon: Users,
                title: "Create Your Account",
                desc: "Sign up free in seconds. No credit card required. The Seeker tier gives you immediate access to five foundation lessons.",
                accent: "#C8900A",
                iconBg: "rgba(200,144,10,0.12)",
              },
              {
                step: "02",
                icon: Sparkles,
                title: "Reveal Your Profile",
                desc: "Enter your birth date. Quintara instantly calculates your Life Path number, Sun sign, and Chinese animal.",
                accent: "#087A55",
                iconBg: "rgba(8,122,85,0.12)",
              },
              {
                step: "03",
                icon: BookOpen,
                title: "Follow Your Path",
                desc: "Your personalized lesson sequence opens. Consult the Oracle at any time. Upgrade when you are ready to go deeper.",
                accent: "#C8900A",
                iconBg: "rgba(200,144,10,0.12)",
              },
            ].map((step, i) => (
              <div key={step.step} className="animate-fade-up" style={{ animationDelay: `${i * 120}ms` }}>
                <div className="card p-8 h-full relative overflow-hidden group">
                  <div className="absolute -top-3 right-5 text-8xl font-[900] leading-none select-none pointer-events-none"
                    style={{ color: "rgba(200,144,10,0.09)" }}>
                    {step.step}
                  </div>
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ background: step.iconBg, border: `1.5px solid ${step.accent}30` }}>
                    <step.icon size={28} style={{ color: step.accent }} />
                  </div>
                  <div className="text-xs font-[800] uppercase tracking-widest mb-2" style={{ color: step.accent }}>
                    Step {step.step}
                  </div>
                  <h3 className="font-[800] text-charcoal text-xl mb-3">{step.title}</h3>
                  <p className="text-stone text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden>
          <svg viewBox="0 0 1440 44" preserveAspectRatio="none" className="w-full h-9 lg:h-11">
            <path d="M0,22 C480,44 960,0 1440,22 L1440,44 L0,44 Z" fill="#F4EEE5" />
          </svg>
        </div>
      </section>

      {/* ── THREE SYSTEMS ──────────────────────────────── */}
      <section className="py-28 lg:py-36" style={{ background: "#F4EEE5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <div className="text-center mb-16">
              <div className="badge badge-gold mb-5">The Method</div>
              <h2 className="section-title text-charcoal mb-5">
                Three ancient systems.{" "}
                <span className="gold-text">One unified path.</span>
              </h2>
              <p className="text-stone text-lg max-w-xl mx-auto leading-relaxed">
                No two people receive the same curriculum. Your cosmic fingerprint determines
                which lessons open first and how the Oracle speaks to you.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {SYSTEMS.map((s, i) => (
              <div key={s.label} className="animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="card bg-white p-8 h-full">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ background: s.iconBg }}>
                    <s.icon size={30} style={{ color: s.iconColor }} />
                  </div>
                  <span className="inline-flex items-center text-xs font-[700] px-3 py-1.5 rounded-full mb-4"
                    style={{ background: s.badgeBg, color: s.badgeText, border: `1px solid ${s.iconColor}33` }}>
                    {s.badge}
                  </span>
                  <h3 className="font-[900] text-charcoal text-xl mb-3">{s.label}</h3>
                  <p className="text-stone text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ORACLE (dark) ──────────────────────────────── */}
      <section className="py-28 lg:py-36 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #07071C 0%, #0B0B28 50%, #0D2B1E 100%)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full -translate-y-1/2 translate-x-1/4"
            style={{ background: "radial-gradient(circle, rgba(8,122,85,0.18) 0%, transparent 65%)" }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.10) 0%, transparent 65%)" }} />
        </div>
        {/* Wave in from parchment */}
        <div className="absolute top-0 left-0 right-0 pointer-events-none" aria-hidden style={{ zIndex: 2 }}>
          <svg viewBox="0 0 1440 52" preserveAspectRatio="none" className="w-full h-10 lg:h-14">
            <path d="M0,0 L1440,0 L1440,38 C1080,10 360,52 0,38 Z" fill="#F4EEE5" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Chat mockup */}
            <div className="animate-fade-left">
              <div className="card-dark p-7">
                <div className="flex items-center gap-3 mb-6 pb-5"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shadow-md">
                    <Sparkles size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="font-[700] text-white text-sm">Quintara Oracle</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#18D498" }} />
                      <span className="text-xs" style={{ color: "rgba(237,232,220,0.50)" }}>Attuned to your chart</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 text-sm mb-6">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
                    style={{ background: "rgba(200,144,10,0.10)", border: "1px solid rgba(200,144,10,0.18)" }}>
                    <Sparkles size={11} style={{ color: "#F5C040" }} />
                    <span style={{ color: "rgba(237,232,220,0.55)" }}>
                      Reading chart for{" "}
                      <span style={{ color: "#F5C040", fontWeight: 700 }}>Life Path 7 · Scorpio Sun · Dragon</span>
                    </span>
                  </div>
                  <div className="flex justify-end">
                    <div className="rounded-2xl rounded-tr-sm px-4 py-3 max-w-[75%] text-sm"
                      style={{ background: "rgba(255,255,255,0.10)", color: "#EDE8DC" }}>
                      Why do I push people away when I need them most?
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
                      style={{ background: "rgba(200,144,10,0.25)" }}>
                      <Sparkles size={13} style={{ color: "#F5C040" }} />
                    </div>
                    <div className="rounded-2xl rounded-tl-sm px-4 py-4 max-w-[82%] text-sm leading-relaxed"
                      style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(237,232,220,0.85)" }}>
                      Your Life Path 7 demands solitude to process — when Scorpio intensity
                      peaks, the Dragon instinct is to retreat and self-contain. What looks
                      like rejection is actually a protection mechanism written into all three
                      of your systems at once.
                      <span style={{ color: "#F5C040" }} className="animate-pulse"> |</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1 rounded-full px-4 py-3 text-sm"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(237,232,220,0.35)" }}>
                    Ask the Oracle anything...
                  </div>
                  <button className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 bg-gold-gradient shadow-md">
                    <ArrowRight size={16} className="text-white" />
                  </button>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="animate-fade-right">
              <div className="badge badge-gold-dark mb-7">
                <Sparkles size={11} />
                AI Oracle — Powered by Claude
              </div>
              <h2 className="section-title text-white mb-5">
                Answers that know who you are.
              </h2>
              <p className="mb-5 leading-relaxed" style={{ color: "rgba(237,232,220,0.72)", fontSize: "1.0625rem" }}>
                Every Oracle response synthesizes all three of your systems simultaneously.
                It does not tell you what Scorpios are like. It tells you what
                a Life Path 7 Scorpio Dragon experiences in this situation.
              </p>
              <p className="mb-10 leading-relaxed" style={{ color: "rgba(237,232,220,0.50)" }}>
                The combination of your three markers is statistically unique to roughly
                one in every 250 people. No other person receives your answer.
              </p>
              <Link href="/oracle" className="btn-gold">
                <Sparkles size={16} />
                Consult the Oracle
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0" aria-hidden>
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 lg:h-16">
            <path d="M0,20 C480,60 960,0 1440,20 L1440,60 L0,60 Z" fill="#FAFAF8" />
          </svg>
        </div>
      </section>

      {/* ── KNOWLEDGE DOMAINS ──────────────────────────── */}
      <section className="py-28 lg:py-36" style={{ background: "#FAFAF8" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <div className="text-center mb-16">
              <div className="badge badge-gold mb-5">The Curriculum</div>
              <h2 className="section-title text-charcoal mb-5">20 Sacred Domains</h2>
              <p className="text-stone text-lg max-w-xl mx-auto leading-relaxed">
                100 lessons across twenty ancient and modern wisdom traditions.
                Your profile determines which domains open first.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {DOMAIN_GRID.map((d, i) => (
              <div key={d.name} className="animate-fade-up" style={{ animationDelay: `${Math.floor(i / 5) * 70}ms` }}>
                <div className="card p-5 text-center group cursor-default">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110"
                    style={{ background: `${d.color}14` }}>
                    <d.icon size={22} style={{ color: d.color }} />
                  </div>
                  <div className="text-xs font-[700] text-charcoal leading-snug">{d.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING OVERVIEW ───────────────────────────── */}
      <section className="py-28 lg:py-36" style={{ background: "#F4EEE5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <div className="text-center mb-16">
              <div className="badge badge-gold mb-5">Pricing</div>
              <h2 className="section-title text-charcoal mb-5">Five tiers. One path.</h2>
              <p className="text-stone text-lg max-w-xl mx-auto">Begin free. Deepen when you are ready.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12 items-start">
            {TIERS.map((tier, i) => {
              const isFeatured = tier.key === "founding_tiger";
              return (
                <div key={tier.key} className="animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                  <div
                    className={`rounded-2xl p-6 flex flex-col h-full transition-all relative ${
                      isFeatured ? "shadow-2xl" : "card bg-white hover:shadow-xl"
                    }`}
                    style={isFeatured
                      ? { background: "linear-gradient(160deg, #07071C 0%, #141442 100%)", border: "1px solid rgba(200,144,10,0.35)" }
                      : {}}
                  >
                    {isFeatured && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-xs font-[800] px-4 py-1.5 rounded-full whitespace-nowrap shadow-md bg-gold-gradient">
                        888 Seats Only
                      </div>
                    )}
                    <div className="text-3xl mb-4">{tier.badge}</div>
                    <div className="font-[800] text-xs mb-2 uppercase tracking-widest"
                      style={{ color: isFeatured ? "#18D498" : "#4A4038" }}>
                      {tier.name}
                    </div>
                    <div className="mb-3">
                      <span className="text-2xl font-[900]"
                        style={{ color: isFeatured ? "#FFFFFF" : "#1A1208" }}>
                        {tier.price}
                      </span>
                      <span className="text-xs ml-1"
                        style={{ color: isFeatured ? "rgba(237,232,220,0.45)" : "#8A7C6E" }}>
                        {tier.billing}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed mb-5 flex-1"
                      style={{ color: isFeatured ? "rgba(237,232,220,0.65)" : "#4A4038" }}>
                      {tier.description}
                    </p>
                    <Link
                      href={tier.key === "seeker" ? "/auth?mode=signup" : `/pricing#${tier.key}`}
                      className={`text-center text-xs font-[700] py-2.5 px-4 rounded-full transition-all ${
                        isFeatured
                          ? "bg-gold-gradient text-white hover:opacity-90 shadow-md"
                          : "border border-border text-stone hover:border-gold hover:text-gold"
                      }`}
                    >
                      {tier.key === "seeker" ? "Start Free" : isFeatured ? "Claim Seat" : "Learn More"}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="animate-fade-up text-center">
            <Link href="/pricing" className="btn-outline inline-flex">
              Compare All Tiers
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────── */}
      <section className="py-28 pb-36 lg:pb-44 relative" style={{ background: "#FAFAF8" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <div className="text-center mb-16">
              <div className="badge badge-gold mb-5">Early Members</div>
              <h2 className="section-title text-charcoal">What seekers are saying</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className="animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="card p-7 h-full flex flex-col">
                  <div className="flex items-center gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} size={14} fill="#C8900A" style={{ color: "#C8900A" }} />
                    ))}
                  </div>
                  <p className="text-stone text-sm leading-relaxed mb-6 flex-1">{t.text}</p>
                  <div className="flex items-center gap-3 pt-5" style={{ borderTop: "1px solid #E5DFD3" }}>
                    <Image
                      src={t.avatar} alt={t.name} width={44} height={44}
                      className="rounded-full object-cover"
                      style={{ border: "2px solid rgba(200,144,10,0.30)" }}
                    />
                    <div>
                      <div className="font-[800] text-charcoal text-sm">{t.name}</div>
                      <div className="text-xs text-muted mt-0.5">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden>
          <svg viewBox="0 0 1440 52" preserveAspectRatio="none" className="w-full h-10 lg:h-14">
            <path d="M0,0 L1440,0 L1440,38 C1080,10 360,52 0,38 Z" fill="#07071C" />
          </svg>
        </div>
      </section>

      {/* ── FOUNDING CTA (dark) ────────────────────────── */}
      <section className="py-28 lg:py-36 relative overflow-hidden"
        style={{ background: "linear-gradient(150deg, #07071C 0%, #0D0D2B 60%, #141442 100%)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.10) 0%, transparent 65%)" }} />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="animate-fade-up">
            <div className="flex items-center justify-center mb-8">
              <div className="rounded-3xl bg-gold-gradient flex items-center justify-center shadow-2xl animate-pulse-gold"
                style={{ width: "4.5rem", height: "4.5rem" }}>
                <Sparkles size={30} className="text-white" />
              </div>
            </div>
            <h2 className="section-title text-white mb-5">
              888 Founding Tiger seats.
              <br />
              Join before they are gone.
            </h2>
            <p className="mb-10 leading-relaxed max-w-2xl mx-auto"
              style={{ color: "rgba(237,232,220,0.68)", fontSize: "1.0625rem" }}>
              A one-time investment of 888 euros for lifetime access to everything Quintara
              will ever build. Your name in the Hall of Tigers. The number 888 is intentional —
              triple abundance.
            </p>

            {/* Seat counter */}
            <div className="max-w-sm mx-auto mb-10 rounded-2xl p-5"
              style={{ background: "rgba(200,144,10,0.10)", border: "1px solid rgba(200,144,10,0.22)" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-[700] uppercase tracking-widest" style={{ color: "rgba(237,232,220,0.50)" }}>
                  Founding seats claimed
                </span>
                <span className="text-sm font-[900]" style={{ color: "#F5C040" }}>247 / 888</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                <div className="h-full bg-gold-gradient rounded-full" style={{ width: "27.8%" }} />
              </div>
              <div className="text-xs mt-2.5" style={{ color: "rgba(237,232,220,0.40)" }}>
                641 seats remaining before this tier closes permanently
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pricing#founding_tiger" className="btn-gold">
                <Sparkles size={17} />
                Claim a Founding Seat
              </Link>
              <Link href="/auth?mode=signup" className="btn-ghost">
                Start Free First
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer className="py-16 px-4 sm:px-6"
        style={{ background: "#07071C", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-gold-gradient flex items-center justify-center shadow-md">
                  <Sparkles size={16} className="text-white" />
                </div>
                <span className="font-[900] text-xl text-white">Quintara</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(237,232,220,0.38)" }}>
                A consciousness and esoteric knowledge platform combining numerology, astrology,
                and AI to personalize your path to self-understanding.
              </p>
            </div>

            <div>
              <div className="font-[800] text-xs mb-5 uppercase tracking-widest"
                style={{ color: "rgba(237,232,220,0.40)" }}>Platform</div>
              <ul className="space-y-3">
                {[["Lessons", "/lessons"], ["The Oracle", "/oracle"], ["Pricing", "/pricing"], ["Sign In", "/auth"]].map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="footer-link text-sm">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-[800] text-xs mb-5 uppercase tracking-widest"
                style={{ color: "rgba(237,232,220,0.40)" }}>Launch</div>
              <ul className="space-y-3">
                <li className="text-sm" style={{ color: "rgba(237,232,220,0.38)" }}>8.8.2026</li>
                <li className="text-sm" style={{ color: "rgba(237,232,220,0.38)" }}>Lion&apos;s Gate Portal</li>
                <li><span className="badge badge-gold-dark" style={{ fontSize: "0.65rem" }}>888 Founding Seats</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="text-xs" style={{ color: "rgba(237,232,220,0.22)" }}>
              2026 Quintara. Consciousness and Esoteric Knowledge Platform.
            </div>
            <div className="text-xs" style={{ color: "rgba(237,232,220,0.22)" }}>
              Launching 8.8.2026 on the Lion&apos;s Gate Portal
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
