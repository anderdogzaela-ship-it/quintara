import { redirect } from "next/navigation";
import { getTierByLevel } from "@/lib/tiers";
import { LESSONS, DOMAINS } from "@/lib/lessons";
import { DEMO_MODE, DEMO_USER, DEMO_PROFILE } from "@/lib/demo-profile";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { Lock, BookOpen, Clock, ChevronRight, Sparkles } from "lucide-react";

async function getUser() {
  if (DEMO_MODE) return { user: DEMO_USER, profile: DEMO_PROFILE };
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null };
  const { data: profile } = await supabase
    .from("profiles").select("tier_level, display_name").eq("id", user.id).single();
  return { user, profile };
}

export default async function LessonsPage() {
  const { user, profile } = await getUser();
  if (!user) redirect("/auth");

  const tierLevel = profile?.tier_level ?? 0;
  const tier = getTierByLevel(tierLevel);
  const available = LESSONS.filter((l) => l.tierRequired <= tierLevel).length;
  const locked = LESSONS.filter((l) => l.tierRequired > tierLevel).length;

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF8" }}>
      <Navbar user={{ email: user.email }} tierName={tier.name} variant="light" />

      {DEMO_MODE && (
        <div className="fixed bottom-4 right-4 z-50 px-4 py-2 rounded-full text-xs font-[700] tracking-wider shadow-md"
          style={{ background: "#FDF0BA", border: "1px solid rgba(200,144,10,0.35)", color: "#78350F" }}>
          DEMO MODE
        </div>
      )}

      {/* Page header */}
      <div className="pt-[4.5rem] relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #07071C 0%, #0D0D2B 60%, #141442 100%)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-16 right-0 w-72 h-72 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.12) 0%, transparent 62%)" }} />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="badge badge-forest-dark mb-3 inline-flex">
            <BookOpen size={10} />
            The Curriculum
          </div>
          <h1 className="text-3xl font-[900] text-white mb-2" style={{ letterSpacing: "-0.03em" }}>
            Sacred Lessons
          </h1>
          <p className="text-sm" style={{ color: "rgba(237,232,220,0.50)" }}>
            <span className="font-[700]" style={{ color: "#18D498" }}>{available} lessons available</span>
            {locked > 0 && (
              <span style={{ color: "rgba(237,232,220,0.40)" }}>
                {" "}&middot; {locked} locked —{" "}
                <Link href="/pricing" className="font-[700]" style={{ color: "#F5C040" }}>
                  upgrade to unlock
                </Link>
              </span>
            )}
          </p>
        </div>
        <div aria-hidden>
          <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full h-10">
            <path d="M0,24 C480,48 960,0 1440,24 L1440,48 L0,48 Z" fill="#FAFAF8" />
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Domain filter chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {DOMAINS.map((domain) => (
            <span key={domain.id}
              className="domain-chip flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-[600]">
              <span>{domain.icon}</span>
              {domain.name}
            </span>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LESSONS.map((lesson) => {
            const domain = DOMAINS.find((d) => d.id === lesson.domain);
            const isLocked = lesson.tierRequired > tierLevel;

            return (
              <div key={lesson.id}
                className={`card flex flex-col overflow-hidden ${isLocked ? "opacity-55" : ""}`}>
                {/* Accent bar */}
                <div className="h-1 flex-shrink-0"
                  style={{ background: isLocked
                    ? "#E5DFD3"
                    : "linear-gradient(90deg, #C8900A, #F5C040)" }} />

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                        style={{ background: "#F4EEE5", border: "1px solid #E5DFD3" }}>
                        {domain?.icon}
                      </div>
                      <div>
                        <div className="text-xs font-[700] text-muted uppercase tracking-wide">
                          {domain?.name}
                        </div>
                        <div className="flex items-center gap-1 text-xs mt-0.5"
                          style={{ color: "rgba(138,124,110,0.65)" }}>
                          <Clock size={10} />
                          {lesson.duration}
                        </div>
                      </div>
                    </div>
                    {isLocked && (
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-full flex-shrink-0"
                        style={{ background: "#EDE5D8", border: "1px solid #E5DFD3" }}>
                        <Lock size={10} className="text-muted" />
                        <span className="text-xs text-muted font-[600]">Locked</span>
                      </div>
                    )}
                  </div>

                  <h3 className={`font-[800] text-sm leading-snug mb-3 ${isLocked ? "text-stone" : "text-charcoal"}`}>
                    {lesson.title}
                  </h3>
                  <p className="text-stone text-xs leading-relaxed mb-4 line-clamp-3 flex-1">
                    {lesson.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {lesson.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-full text-muted"
                        style={{ background: "#EDE5D8", border: "1px solid #E5DFD3" }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isLocked ? (
                    <Link href="/pricing"
                      className="unlock-btn flex items-center justify-center gap-2 text-xs font-[700] py-2.5 px-4 rounded-full">
                      <Lock size={11} />
                      Unlock Lesson
                    </Link>
                  ) : (
                    <Link href={`/lessons/${lesson.slug}`}
                      className="flex items-center justify-center gap-2 text-xs font-[700] py-2.5 px-4 rounded-full bg-gold-gradient text-white hover:opacity-90 transition-all shadow-sm">
                      <Sparkles size={11} />
                      Begin Lesson
                      <ChevronRight size={11} />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
