"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DEMO_MODE } from "@/lib/demo-profile";
import {
  Sparkles, Mail, Lock, ArrowRight, CheckCircle2, Star, Eye, EyeOff,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

function AuthForm() {
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"signin" | "signup">(
    searchParams.get("mode") === "signup" ? "signup" : "signin"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // Demo mode — bypass Supabase and show the full flow with sample data
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 600));
      if (mode === "signup") {
        router.push("/onboarding");
      } else {
        router.push(searchParams.get("redirect") ?? "/dashboard");
      }
      return;
    }

    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/onboarding` },
      });
      if (error) { setError(error.message); }
      else { setSuccess("Check your email to confirm your account, then sign in."); setMode("signin"); }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { setError(error.message); }
      else {
        const redirect = searchParams.get("redirect") ?? "/dashboard";
        router.push(redirect);
        router.refresh();
      }
    }
    setLoading(false);
  }

  const benefits = [
    "Free access to 5 foundation lessons",
    "Instant cosmic profile — Life Path, Sun Sign, Chinese Animal",
    "Personalized lesson sequence built for you",
    "888 Founding Tiger seats available",
  ];

  return (
    <div className="min-h-screen flex" style={{ background: "#FAFAF8" }}>
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[52%] relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80"
            alt="Sacred mountain path" fill className="object-cover" priority
          />
        </div>
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(160deg, rgba(7,7,28,0.92) 0%, rgba(13,13,43,0.88) 50%, rgba(8,122,85,0.80) 100%)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-56 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(200,144,10,0.22), transparent)" }} />
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(200,144,10,0.16) 0%, transparent 65%)" }} />

        <div className="relative z-10 flex flex-col justify-between p-14 text-white w-full">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gold-gradient flex items-center justify-center shadow-md">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-[900] text-xl">Quintara</span>
          </Link>

          <div>
            <h2 className="font-[900] mb-6 leading-tight"
              style={{ fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)", letterSpacing: "-0.03em" }}>
              Your path is written<br />
              in the stars.{" "}
              <span className="gold-text-bright">Begin reading it.</span>
            </h2>

            <ul className="space-y-4 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm font-[600]"
                  style={{ color: "rgba(237,232,220,0.88)" }}>
                  <CheckCircle2 size={16} style={{ color: "#F5C040", flexShrink: 0, marginTop: 2 }} />
                  {b}
                </li>
              ))}
            </ul>

            <div className="rounded-2xl p-5"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(200,144,10,0.35)" }}>
              <div className="flex items-center gap-3 mb-1">
                <Star size={16} style={{ color: "#F5C040" }} />
                <div className="text-2xl font-[900]" style={{ color: "#F5C040" }}>8.8.2026</div>
              </div>
              <div className="text-sm font-[500]" style={{ color: "rgba(237,232,220,0.60)" }}>
                Platform launches on the Lion&apos;s Gate Portal
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-12 py-12"
        style={{ background: "linear-gradient(160deg, #FAFAF8 0%, #F4EEE5 100%)" }}>
        <div className="w-full max-w-[420px]">

          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="w-8 h-8 rounded-xl bg-gold-gradient flex items-center justify-center">
              <Sparkles size={15} className="text-white" />
            </div>
            <span className="font-[900] text-xl text-charcoal">Quintara</span>
          </Link>

          {/* Heading */}
          <h1 className="text-[1.75rem] font-[900] text-charcoal mb-1.5"
            style={{ letterSpacing: "-0.03em" }}>
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-sm mb-8" style={{ color: "#8A7C6E" }}>
            {mode === "signup"
              ? "Free to start. Your cosmic profile awaits."
              : "Continue where your path left off."}
          </p>

          {/* Mode toggle */}
          <div className="flex rounded-2xl mb-8" style={{ background: "#E8DDD0", padding: "5px", gap: "4px" }}>
            {(["signup", "signin"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(null); setSuccess(null); }}
                className={`flex-1 py-3 rounded-xl text-sm font-[800] transition-all relative overflow-hidden ${
                  mode === m ? "bg-white shadow text-charcoal" : "text-stone hover:text-charcoal"
                }`}
              >
                {m === "signup" ? "Sign Up" : "Sign In"}
                {mode === m && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-10 rounded-full bg-gold-gradient" />
                )}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-xs font-[800] uppercase tracking-widest mb-2.5"
                style={{ color: "#6B5E52" }}>
                Email Address
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center pointer-events-none"
                  style={{ background: "rgba(200,144,10,0.12)" }}>
                  <Mail size={15} style={{ color: "#C8900A" }} />
                </div>
                <input
                  type="email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-field"
                  style={{ paddingLeft: "3.75rem", background: "#FFFFFF" }}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-[800] uppercase tracking-widest mb-2.5"
                style={{ color: "#6B5E52" }}>
                Password
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center pointer-events-none"
                  style={{ background: "rgba(200,144,10,0.12)" }}>
                  <Lock size={15} style={{ color: "#C8900A" }} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required minLength={8}
                  className="input-field"
                  style={{ paddingLeft: "3.75rem", paddingRight: "3.5rem", background: "#FFFFFF" }}
                  placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 p-1.5 rounded-lg transition-colors focus:outline-none"
                  style={{ color: showPassword ? "#C8900A" : "#B0A898" }}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl px-4 py-3 text-sm font-[500] flex items-start gap-2"
                style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: "#DC2626" }}>
                <span className="flex-shrink-0 mt-0.5">!</span>
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="rounded-xl px-4 py-3 text-sm font-[500] flex items-start gap-2"
                style={{ background: "#CCFAEC", border: "1px solid #A7F3D0", color: "#064E3B" }}>
                <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" />
                {success}
              </div>
            )}

            {/* CTA */}
            <button
              type="submit" disabled={loading}
              className="btn-gold w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              style={{ padding: "1rem 1.5rem", fontSize: "0.9375rem", marginTop: "0.5rem" }}>
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Please wait...
                </>
              ) : (
                <>
                  {mode === "signup" ? "Create Free Account" : "Sign In"}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Switch mode */}
          <p className="text-center text-xs mt-6 pb-6" style={{ color: "#8A7C6E", borderBottom: "1px solid #E5DFD3" }}>
            {mode === "signup" ? "Already have an account? " : "No account yet? "}
            <button
              onClick={() => { setMode(mode === "signup" ? "signin" : "signup"); setError(null); }}
              className="font-[800] hover:underline" style={{ color: "#C8900A" }}>
              {mode === "signup" ? "Sign in" : "Sign up free"}
            </button>
          </p>

          {/* Trust signal */}
          <div className="mt-6 rounded-2xl px-5 py-4 flex items-center justify-center gap-3"
            style={{ background: "rgba(200,144,10,0.07)", border: "1px solid rgba(200,144,10,0.18)" }}>
            <div className="flex -space-x-2 flex-shrink-0">
              {[
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&auto=format&fit=crop&q=80",
                "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=40&h=40&auto=format&fit=crop&q=80",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&auto=format&fit=crop&q=80",
              ].map((src, i) => (
                <div key={i} className="w-8 h-8 rounded-full overflow-hidden relative"
                  style={{ border: "2px solid #F4EEE5", zIndex: 3 - i }}>
                  <Image src={src} alt="Seeker" fill className="object-cover" sizes="32px" />
                </div>
              ))}
            </div>
            <p className="text-xs font-[600]" style={{ color: "#78624F" }}>
              Joined by <span className="font-[900]" style={{ color: "#C8900A" }}>3,247</span> seekers on the path
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return <Suspense><AuthForm /></Suspense>;
}
