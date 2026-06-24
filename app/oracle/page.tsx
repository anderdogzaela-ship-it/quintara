"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Sparkles, Send, RotateCcw, ArrowUpRight } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What does my Life Path number mean for my career path?",
  "How does my Chinese animal interact with my Sun sign?",
  "What shadow patterns should I be working with right now?",
  "What is the most important lesson for me this year?",
  "How do my three cosmic systems work together?",
];

function OracleChat() {
  const searchParams = useSearchParams();
  const context = searchParams.get("context");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(
    context ? `How does "${context}" apply to my personal chart?` : ""
  );
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function autoResize(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
  }

  async function sendMessage(e?: React.FormEvent) {
    e?.preventDefault();
    if (!input.trim() || loading) return;
    const userMessage: Message = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    if (inputRef.current) inputRef.current.style.height = "auto";
    setLoading(true);

    try {
      const res = await fetch("/api/oracle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      if (!res.ok || !res.body) throw new Error("No response");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));
        for (const line of lines) {
          const data = line.slice(6);
          if (data === "[DONE]") break;
          try {
            const parsed = JSON.parse(data);
            assistantText += parsed.text ?? "";
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1] = { role: "assistant", content: assistantText };
              return updated;
            });
          } catch { /* skip */ }
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "The Oracle is momentarily silent. Please try your question again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  return (
    <div className="min-h-screen flex flex-col"
      style={{ background: "linear-gradient(160deg, #07071C 0%, #0D0D2B 100%)" }}>
      <Navbar variant="dark" />

      {/* Header */}
      <div className="pt-[4.5rem]" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gold-gradient flex items-center justify-center shadow-lg animate-pulse-gold">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-[900] text-white text-xl" style={{ letterSpacing: "-0.025em" }}>
              Quintara Oracle
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#18D498" }} />
              <span className="text-xs" style={{ color: "rgba(237,232,220,0.45)" }}>
                Attuned to your cosmic profile
              </span>
            </div>
          </div>
          {messages.length > 0 && (
            <button onClick={() => setMessages([])}
              className="ml-auto flex items-center gap-1.5 text-xs px-3 py-2 rounded-full transition-colors"
              style={{ color: "rgba(237,232,220,0.45)" }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.color = "rgba(237,232,220,0.80)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "rgba(237,232,220,0.45)";
              }}>
              <RotateCcw size={13} />
              New conversation
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

          {messages.length === 0 ? (
            <div className="py-8 max-w-2xl mx-auto">
              {/* Glow icon */}
              <div className="relative flex items-center justify-center mb-10">
                <div className="absolute w-40 h-40 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(200,144,10,0.18) 0%, transparent 70%)" }} />
                <div className="relative w-22 h-22 rounded-3xl bg-gold-gradient flex items-center justify-center shadow-2xl animate-pulse-gold"
                  style={{ width: "5.5rem", height: "5.5rem" }}>
                  <Sparkles size={38} className="text-white" />
                </div>
              </div>

              <div className="text-center mb-12">
                <h2 className="text-3xl font-[900] text-white mb-3" style={{ letterSpacing: "-0.03em" }}>
                  The Oracle awaits your question
                </h2>
                <p className="text-sm max-w-md mx-auto leading-relaxed"
                  style={{ color: "rgba(237,232,220,0.50)" }}>
                  Every answer is drawn from your cosmic chart. Ask about your numerology,
                  astrology, shadow patterns, relationships, or any lesson you have encountered.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => { setInput(s); inputRef.current?.focus(); }}
                    className="card-dark text-left text-sm px-5 py-4 flex items-start justify-between gap-3 group transition-all"
                    style={{ borderRadius: "1rem" }}>
                    <span className="leading-snug" style={{ color: "rgba(237,232,220,0.72)" }}>{s}</span>
                    <ArrowUpRight size={14} className="flex-shrink-0 mt-0.5"
                      style={{ color: "rgba(200,144,10,0.60)" }} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "assistant" && (
                    <div className="w-9 h-9 rounded-xl bg-gold-gradient flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                      <Sparkles size={14} className="text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-5 py-4 text-sm leading-relaxed ${
                      msg.role === "user" ? "rounded-2xl rounded-tr-sm" : "card-dark rounded-2xl rounded-tl-sm"
                    }`}
                    style={msg.role === "user"
                      ? { background: "rgba(255,255,255,0.10)", color: "#EDE8DC" }
                      : { color: "rgba(237,232,220,0.82)" }}>
                    {msg.content}
                    {loading && i === messages.length - 1 && msg.role === "assistant" && (
                      <span style={{ color: "#F5C040" }} className="animate-pulse"> |</span>
                    )}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "rgba(13,13,43,0.80)", backdropFilter: "blur(12px)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <form onSubmit={sendMessage} className="flex gap-3 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={autoResize}
              onKeyDown={handleKeyDown}
              disabled={loading}
              rows={1}
              placeholder="Ask the Oracle anything... (Enter to send)"
              className="flex-1 resize-none py-3.5 leading-relaxed rounded-2xl text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.10)",
                color: "#EDE8DC",
                fontFamily: "var(--font-nunito), sans-serif",
                padding: "0.875rem 1.25rem",
                minHeight: "52px",
              }}
              onFocus={e => (e.currentTarget.style.borderColor = "rgba(200,144,10,0.40)")}
              onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)")}
            />
            <button type="submit" disabled={loading || !input.trim()}
              className="btn-gold flex-shrink-0 disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none"
              style={{ padding: "0.875rem 1.25rem", minWidth: "52px", justifyContent: "center" }}>
              {loading
                ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : <Send size={16} />}
            </button>
          </form>
          <p className="text-center text-xs mt-3" style={{ color: "rgba(237,232,220,0.25)" }}>
            Powered by Claude AI by Anthropic. Draws from your cosmic profile.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function OraclePage() {
  return <Suspense><OracleChat /></Suspense>;
}
