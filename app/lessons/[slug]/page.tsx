import { redirect, notFound } from "next/navigation";
import { getLessonBySlug, getDomainById } from "@/lib/lessons";
import { getTierByLevel } from "@/lib/tiers";
import { DEMO_MODE, DEMO_USER, DEMO_PROFILE } from "@/lib/demo-profile";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { Lock, ArrowLeft, Clock, Sparkles, ChevronRight, BookOpen } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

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

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) notFound();

  const { user, profile } = await getUser();
  if (!user) redirect("/auth");

  const tierLevel = profile?.tier_level ?? 0;
  const tier = getTierByLevel(tierLevel);
  const isLocked = lesson.tierRequired > tierLevel;
  const requiredTier = getTierByLevel(lesson.tierRequired);
  const domain = getDomainById(lesson.domain);

  if (isLocked) {
    return (
      <div className="min-h-screen" style={{ background: "#FAFAF8" }}>
        <Navbar user={{ email: user.email }} tierName={tier.name} variant="light" />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-36 pb-20 text-center">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "#EDE5D8", border: "1px solid #E5DFD3" }}>
            <Lock size={32} className="text-muted" />
          </div>
          <h1 className="text-2xl font-[800] text-charcoal mb-3">{lesson.title}</h1>
          <p className="text-stone mb-2 leading-relaxed">
            This lesson requires the{" "}
            <span className="font-[700]" style={{ color: "#C8900A" }}>{requiredTier.name}</span> tier or higher.
          </p>
          <p className="text-muted text-sm mb-8">
            You are currently on the <span className="font-[700] text-charcoal">{tier.name}</span> tier.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pricing" className="btn-gold">
              <Sparkles size={15} />
              Upgrade to {requiredTier.name}
            </Link>
            <Link href="/lessons" className="btn-outline">
              <ArrowLeft size={15} />
              Back to Lessons
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF8" }}>
      <Navbar user={{ email: user.email }} tierName={tier.name} variant="light" />

      {DEMO_MODE && (
        <div className="fixed bottom-4 right-4 z-50 px-4 py-2 rounded-full text-xs font-[700] tracking-wider shadow-md"
          style={{ background: "#FDF0BA", border: "1px solid rgba(200,144,10,0.35)", color: "#78350F" }}>
          DEMO MODE
        </div>
      )}

      {/* Lesson header banner */}
      <div className="pt-[4.5rem] relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #07071C 0%, #0D0D2B 60%, #141442 100%)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-16 right-0 w-64 h-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(200,144,10,0.12) 0%, transparent 62%)" }} />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-14 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs mb-8" style={{ color: "rgba(237,232,220,0.40)" }}>
            <Link href="/lessons" className="flex items-center gap-1 transition-colors hover:text-white">
              <BookOpen size={11} /> Lessons
            </Link>
            <ChevronRight size={11} />
            <span style={{ color: "rgba(237,232,220,0.65)" }}>{domain?.name}</span>
          </nav>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.10)" }}>
              {domain?.icon}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="badge badge-gold-dark text-xs">{domain?.name}</span>
                <div className="flex items-center gap-1 text-xs" style={{ color: "rgba(237,232,220,0.40)" }}>
                  <Clock size={11} />
                  {lesson.duration} read
                </div>
              </div>
              <h1 className="text-2xl font-[900] text-white leading-tight" style={{ letterSpacing: "-0.025em" }}>
                {lesson.title}
              </h1>
            </div>
          </div>
        </div>
        <div aria-hidden>
          <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full h-10">
            <path d="M0,24 C480,48 960,0 1440,24 L1440,48 L0,48 Z" fill="#FAFAF8" />
          </svg>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-20">
        {/* Summary */}
        <p className="text-stone text-base leading-relaxed mb-3 pt-4">{lesson.summary}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {lesson.tags.map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 rounded-full text-muted"
              style={{ background: "#EDE5D8", border: "1px solid #E5DFD3" }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Content */}
        <div className="card bg-white p-8 mb-8">
          <div className="space-y-5">
            {lesson.content.split("\n\n").map((para, i) => (
              <p key={i} className="text-stone leading-relaxed" style={{ fontSize: "0.9375rem" }}>
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Oracle CTA */}
        <div className="rounded-2xl p-6 mb-8 flex items-start gap-4 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #07071C 0%, #0D0D2B 50%, #0A2B1D 100%)", border: "1px solid rgba(200,144,10,0.22)" }}>
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 85% 50%, rgba(8,122,85,0.15) 0%, transparent 60%)" }} />
          <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-gold-gradient shadow-md relative z-10">
            <Sparkles size={19} className="text-white" />
          </div>
          <div className="flex-1 relative z-10">
            <div className="font-[800] text-white text-sm mb-1">Go deeper with the Oracle</div>
            <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(237,232,220,0.55)" }}>
              Ask the Oracle how {lesson.title.toLowerCase()} applies to your specific cosmic chart.
            </p>
            <Link
              href={`/oracle?context=${encodeURIComponent(lesson.title)}`}
              className="inline-flex items-center gap-2 text-xs font-[700] py-2 px-4 rounded-full bg-gold-gradient text-white hover:opacity-90 transition-all shadow-sm">
              <Sparkles size={11} />
              Ask the Oracle
              <ChevronRight size={11} />
            </Link>
          </div>
        </div>

        {/* Footer nav */}
        <div className="flex items-center justify-between pt-2">
          <Link href="/lessons"
            className="flex items-center gap-2 text-sm font-[700] text-stone hover:text-charcoal transition-colors">
            <ArrowLeft size={14} />
            All Lessons
          </Link>
          <span className="badge badge-forest text-xs">{tier.name}</span>
        </div>
      </div>
    </div>
  );
}
