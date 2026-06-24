"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Sparkles, LogOut, ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface NavbarProps {
  user?: { email?: string } | null;
  tierName?: string;
  variant?: "dark" | "light";
}

export default function Navbar({ user, tierName, variant = "dark" }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  const guestLinks = [
    { href: "/", label: "Home" },
    { href: "/pricing", label: "Pricing" },
  ];

  const authLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/lessons", label: "Lessons" },
    { href: "/oracle", label: "Oracle" },
    { href: "/pricing", label: "Upgrade" },
  ];

  const links = user ? authLinks : guestLinks;

  const isDark = variant === "dark";

  // At rest on dark pages: transparent. Everywhere else, and always when scrolled: white glass.
  const navBg = scrolled
    ? "backdrop-blur-lg shadow-sm border-b border-border-light"
    : isDark
      ? "bg-transparent"
      : "bg-white/95 backdrop-blur-md border-b border-border-light";

  const navStyle: React.CSSProperties = scrolled
    ? { background: "rgba(255,255,255,0.92)", borderBottom: "1px solid rgba(229,223,211,0.60)" }
    : {};

  // Logo grows subtly on scroll: icon +1 size unit, text slightly larger
  const logoIconCls    = scrolled ? "w-9 h-9 rounded-xl" : "w-8 h-8 rounded-xl";
  const logoSparkleSize = scrolled ? 18 : 16;
  const logoTextSize    = scrolled ? "text-[1.375rem]" : "text-xl";

  // Text colour: white when on dark hero, charcoal once scrolled (always over light bg)
  const onDark = isDark && !scrolled;
  const logoTextColor = onDark ? "text-white" : "text-charcoal";
  const linkColor     = onDark ? "text-white/80 hover:text-white" : "text-stone hover:text-charcoal";
  const activeColor   = onDark ? "bg-white/10 text-white" : "bg-gold-pale text-gold font-[700]";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      style={navStyle}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[4.5rem]">

          {/* Logo — grows on scroll */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className={`${logoIconCls} bg-gold-gradient flex items-center justify-center shadow-md group-hover:scale-105 transition-all duration-300`}>
              <Sparkles size={logoSparkleSize} className="text-white" />
            </div>
            <span className={`font-[900] ${logoTextSize} tracking-tight transition-all duration-300 ${logoTextColor}`}
              style={{ fontFamily: "var(--font-nunito)" }}>
              Quintara
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded-full text-sm font-[600] transition-all ${
                  pathname === href ? activeColor : `${linkColor} hover:bg-black/5`
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {tierName && (
                  <span className={onDark ? "badge badge-gold-dark" : "badge badge-gold"}>
                    {tierName}
                  </span>
                )}
                <button
                  onClick={signOut}
                  className={`flex items-center gap-1.5 text-sm transition-colors px-3 py-2 rounded-full hover:bg-black/5 ${
                    onDark ? "text-white/60 hover:text-white" : "text-muted hover:text-charcoal"
                  }`}
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth"
                  className={`text-sm font-[600] transition-colors px-4 py-2 rounded-full ${
                    onDark ? "text-white/80 hover:text-white" : "text-stone hover:text-charcoal"
                  }`}
                >
                  Sign In
                </Link>
                <Link href="/auth?mode=signup" className="btn-gold text-sm"
                  style={{ padding: "0.625rem 1.5rem" }}>
                  <Sparkles size={14} />
                  Begin Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded-xl transition-all ${
              onDark
                ? "text-white hover:bg-white/10"
                : "text-stone hover:text-charcoal hover:bg-cream"
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-border-light shadow-xl animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-[600] transition-all ${
                  pathname === href
                    ? "bg-gold-pale text-gold"
                    : "text-stone hover:bg-parchment hover:text-charcoal"
                }`}
              >
                {label}
                <ChevronRight size={14} className="text-muted" />
              </Link>
            ))}

            <div className="pt-3 border-t border-border-light space-y-2">
              {user ? (
                <>
                  {tierName && (
                    <div className="px-4 py-2">
                      <span className="badge badge-gold">{tierName}</span>
                    </div>
                  )}
                  <button
                    onClick={signOut}
                    className="flex items-center gap-2 w-full px-4 py-3 rounded-xl text-sm text-muted hover:text-charcoal hover:bg-parchment transition-all"
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-[600] text-stone hover:bg-parchment"
                  >
                    Sign In <ChevronRight size={14} className="text-muted" />
                  </Link>
                  <Link
                    href="/auth?mode=signup"
                    onClick={() => setOpen(false)}
                    className="btn-gold w-full justify-center text-sm"
                    style={{ padding: "0.75rem 1.5rem" }}
                  >
                    <Sparkles size={14} />
                    Begin Free
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
