import { redirect } from "next/navigation";
import { getTierByLevel } from "@/lib/tiers";
import { LIFE_PATH_MEANINGS } from "@/lib/numerology";
import { getSunSign, getChineseAnimal } from "@/lib/astrology";
import { LESSONS, DOMAINS } from "@/lib/lessons";
import { DEMO_MODE, DEMO_USER, DEMO_PROFILE } from "@/lib/demo-profile";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { Sparkles, BookOpen, ArrowUpCircle, Star, ChevronRight, Lock } from "lucide-react";

async function getUser() {
  if (DEMO_MODE) return { user: DEMO_USER, profile: DEMO_PROFILE };
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null };
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  return { user, profile };
}

export default async function DashboardPage() {
  const { user, profile } = await getUser();
  if (!user) redirect("/auth");
  if (!profile?.onboarding_complete) redirect("/onboarding");

  const tier = getTierByLevel(profile.tier_level ?? 0);
  const lifePathMeaning = LIFE_PATH_MEANINGS[profile.life_path ?? 1];
  const parts = (profile.birth_date ?? "1990-01-01").split("-").map(Number);
  const sunSign = getSunSign(parts[1], parts[2]);
  const chineseAnimal = getChineseAnimal(parts[0]);
  const accessibleLessons = LESSONS.filter((l) => l.tierRequired <= (profile.tier_level ?? 0));
  const lockedLessons = LESSONS.filter((l) => l.tierRequired > (profile.tier_level ?? 0));

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF8" }}>
      <Navbar user={{ email: user.email }} tierName={tier.name} variant="light" />

      {DEMO_MODE && (
        <div className="fixed bottom-4 right-4 z-50 px-4 py-2 rounded-full text-xs font-[700] tracking-wider shadow-md"
          style={{ background: "#FDF0BA", border: "1px solid rgba(200,144,10,0.35)", color: "#78350F" }}>
          DEMO MODE
        </div>
      )}

      {/* Welcome banner */}
      <div className="pt-[4.5rem] relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #07071C 0%, #0D0D2B 60%, #141442 100%)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.16) 0%, transparent 62%)" }} />
          <div className="absolute bottom-0 -left-10 w-64 h-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(8,122,85,0.12) 0%, transparent 65%)" }} />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="badge badge-gold-dark mb-3">{tier.badge} {tier.name}</span>
              <h1 className="text-3xl font-[900] text-white mb-1" style={{ letterSpacing: "-0.03em" }}>
                Welcome back, {profile.display_name || "Seeker"}.
              </h1>
              <p className="text-sm" style={{ color: "rgba(237,232,220,0.50)" }}>Your path continues here.</p>
            </div>
            <Link href="/oracle" className="btn-gold flex-shrink-0"
              style={{ padding: "0.75rem 1.5rem", fontSize: "0.875rem" }}>
              <Sparkles size={15} />
              Consult Oracle
            </Link>
          </div>
        </div>
        {/* Wave */}
        <div className="relative" aria-hidden>
          <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full h-10">
            <path d="M0,24 C480,48 960,0 1440,24 L1440,48 L0,48 Z" fill="#FAFAF8" />
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Sidebar */}
          <div className="space-y-5">

            {/* Cosmic profile card */}
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-xl bg-gold-gradient flex items-center justify-center shadow-sm">
                  <Sparkles size={14} className="text-white" />
                </div>
                <span className="text-xs font-[800] text-charcoal uppercase tracking-widest">Cosmic Profile</span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-xs font-[700] text-muted uppercase tracking-wider mb-1">Life Path</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl font-[900]" style={{ color: "#C8900A" }}>{profile.life_path}</span>
                    <span className="font-[700] text-charcoal text-sm">{lifePathMeaning?.title}</span>
                  </div>
                  <p className="text-stone text-xs leading-relaxed">
                    {lifePathMeaning?.summary?.slice(0, 85)}...
                  </p>
                </div>

                <div className="pt-4" style={{ borderTop: "1px solid #E5DFD3" }}>
                  <div className="text-xs font-[700] text-muted uppercase tracking-wider mb-2">Sun Sign</div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{sunSign.symbol}</span>
                    <span className="font-[700] text-charcoal text-sm">{sunSign.sign}</span>
                    <span className="text-xs text-muted">{sunSign.element}</span>
                  </div>
                </div>

                <div className="pt-4" style={{ borderTop: "1px solid #E5DFD3" }}>
                  <div className="text-xs font-[700] text-muted uppercase tracking-wider mb-2">Chinese Animal</div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{chineseAnimal.symbol}</span>
                    <span className="font-[700] text-charcoal text-sm">{chineseAnimal.animal}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick access */}
            <div className="card p-5">
              <div className="text-xs font-[800] text-charcoal uppercase tracking-widest mb-4">Quick Access</div>
              <div className="space-y-1">
                {[
                  { href: "/oracle",  icon: Sparkles,       label: "Consult the Oracle", color: "#C8900A" },
                  { href: "/lessons", icon: BookOpen,       label: "All Lessons",         color: "#087A55" },
                  { href: "/pricing", icon: ArrowUpCircle,  label: "Upgrade Tier",        color: "#8A7C6E" },
                ].map(({ href, icon: Icon, label, color }) => (
                  <Link key={href} href={href}
                    className="quick-access-link flex items-center gap-3 px-3 py-2.5">
                    <Icon size={15} style={{ color, flexShrink: 0 }} />
                    <span className="text-sm font-[600] text-stone">{label}</span>
                    <ChevronRight size={13} className="ml-auto text-muted" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Tier progress */}
            {tier.key !== "founding_tiger" && (
              <div className="card p-5">
                <div className="text-xs font-[800] text-charcoal uppercase tracking-widest mb-3">Your Tier</div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Star size={13} style={{ color: "#C8900A" }} />
                    <span className="font-[700] text-charcoal text-sm">{tier.name}</span>
                  </div>
                  <span className="text-xs text-muted">{accessibleLessons.length} lessons</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mb-4" style={{ background: "#EDE5D8" }}>
                  <div className="h-full bg-gold-gradient rounded-full transition-all"
                    style={{ width: `${(tier.level / 4) * 100}%` }} />
                </div>
                <Link href="/pricing" className="btn-outline w-full justify-center text-xs"
                  style={{ padding: "0.625rem 1.25rem" }}>
                  Unlock More
                  <ChevronRight size={13} />
                </Link>
              </div>
            )}
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Oracle CTA */}
            <div className="rounded-2xl overflow-hidden relative"
              style={{ background: "linear-gradient(135deg, #07071C 0%, #0D0D2B 50%, #0D2B1E 100%)", border: "1px solid rgba(200,144,10,0.25)" }}>
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 85% 50%, rgba(200,144,10,0.10) 0%, transparent 58%)" }} />
              <div className="relative z-10 p-6 flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 bg-gold-gradient shadow-lg">
                  <Sparkles size={24} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-[900] text-white text-base mb-1">Ask the Oracle</div>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(237,232,220,0.55)" }}>
                    Your guide knows Life Path {profile.life_path}, {sunSign.sign} Sun,
                    and {chineseAnimal.animal} chart. Every answer is specific to you.
                  </p>
                </div>
                <Link href="/oracle"
                  className="flex-shrink-0 inline-flex items-center gap-2 text-sm font-[700] py-3 px-5 rounded-full bg-gold-gradient text-white shadow-md hover:opacity-90 transition-all whitespace-nowrap">
                  <Sparkles size={13} />
                  Consult Now
                </Link>
              </div>
            </div>

            {/* Your lessons */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-[800] text-charcoal text-lg">Your Lessons</h2>
                <Link href="/lessons"
                  className="text-xs font-[700] flex items-center gap-1 transition-colors hover:opacity-70"
                  style={{ color: "#C8900A" }}>
                  View all <ChevronRight size={13} />
                </Link>
              </div>

              <div className="grid gap-4">
                {accessibleLessons.slice(0, 4).map((lesson) => {
                  const domain = DOMAINS.find((d) => d.id === lesson.domain);
                  return (
                    <Link key={lesson.id} href={`/lessons/${lesson.slug}`}
                      className="card bg-white flex items-start gap-4 p-5 group">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-colors"
                        style={{ background: "#FDF0BA", border: "1px solid rgba(200,144,10,0.18)" }}>
                        {domain?.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-muted font-[600]">{domain?.name}</span>
                          <span className="text-xs" style={{ color: "rgba(138,124,110,0.60)" }}>· {lesson.duration}</span>
                        </div>
                        <div className="lesson-card-title font-[700] text-sm leading-snug mb-1">
                          {lesson.title}
                        </div>
                        <p className="text-stone text-xs leading-relaxed line-clamp-2">{lesson.summary}</p>
                      </div>
                      <ChevronRight size={15} className="text-muted flex-shrink-0 mt-1" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Locked */}
            {lockedLessons.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-[800] text-stone text-lg">
                    Locked
                    <span className="ml-2 text-sm font-[600] text-muted">({lockedLessons.length})</span>
                  </h2>
                  <Link href="/pricing"
                    className="text-xs font-[700] flex items-center gap-1"
                    style={{ color: "#C8900A" }}>
                    Unlock <ChevronRight size={13} />
                  </Link>
                </div>
                <div className="grid gap-4">
                  {lockedLessons.slice(0, 2).map((lesson) => {
                    const domain = DOMAINS.find((d) => d.id === lesson.domain);
                    return (
                      <div key={lesson.id}
                        className="card bg-white flex items-start gap-4 p-5 relative"
                        style={{ opacity: 0.55, cursor: "default" }}>
                        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                          style={{ background: "#EDE5D8", border: "1px solid #E5DFD3" }}>
                          <Lock size={10} className="text-muted" />
                          <span className="text-xs text-muted font-[600]">Locked</span>
                        </div>
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                          style={{ background: "#EDE5D8", border: "1px solid #E5DFD3" }}>
                          {domain?.icon}
                        </div>
                        <div className="flex-1 min-w-0 pr-20">
                          <div className="text-xs text-muted font-[600] mb-1">{domain?.name} · {lesson.duration}</div>
                          <div className="font-[700] text-muted text-sm leading-snug">{lesson.title}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
