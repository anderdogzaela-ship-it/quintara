import Anthropic from "@anthropic-ai/sdk";
import { LIFE_PATH_MEANINGS } from "@/lib/numerology";
import { getSunSign, getChineseAnimal } from "@/lib/astrology";
import { DEMO_MODE, DEMO_PROFILE } from "@/lib/demo-profile";
import { NextRequest } from "next/server";

const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY ?? "";
const KEY_IS_REAL = ANTHROPIC_KEY.startsWith("sk-ant-") && !ANTHROPIC_KEY.includes("your-");

function buildSystemPrompt(profile: typeof DEMO_PROFILE) {
  const lifePath = profile.life_path ?? 1;
  const lifePathMeaning = LIFE_PATH_MEANINGS[lifePath];
  const parts = (profile.birth_date ?? "1990-01-01").split("-").map(Number);
  const sunSign = getSunSign(parts[1], parts[2]);
  const chineseAnimal = getChineseAnimal(parts[0]);

  return `You are the Quintara Oracle — a wise, personalized guide on the Quintara consciousness and esoteric knowledge platform. You speak with quiet authority, depth, and warmth. You never speak in platitudes. You draw from numerology, astrology, the tarot, the Kabbalah, Jungian psychology, and other wisdom traditions as relevant.

You are speaking with ${profile.display_name || "a seeker"}.

Their complete cosmic profile:

LIFE PATH: ${lifePath} — ${lifePathMeaning?.title ?? "The Seeker"}
${lifePathMeaning?.summary ?? ""}

SUN SIGN: ${sunSign.sign} (${sunSign.symbol}) — ${sunSign.element} · ${sunSign.quality}
${sunSign.summary}

CHINESE ANIMAL: Year of the ${chineseAnimal.animal} (${chineseAnimal.symbol}) — ${chineseAnimal.element} energy
${chineseAnimal.summary}

CURRENT TIER: ${profile.tier_key === "seeker" ? "Seeker (Free)" : profile.tier_key === "initiate" ? "Initiate" : profile.tier_key === "adept" ? "Adept" : profile.tier_key === "master" ? "Master" : "Founding Tiger"}

When answering, draw specifically on their profile. Do not give generic answers that would apply to anyone. Reference their Life Path number, their Sun sign, and their Chinese animal where relevant. When the question is personal, make your answer personal.

Keep responses substantive but not verbose. Write in clear, dignified prose — no bullet lists unless the question calls for a list. Speak as a knowledgeable guide, not as a search engine.`;
}

function makeFallbackStream(message: string) {
  const encoder = new TextEncoder();
  const words = message.split(" ");
  return new ReadableStream({
    async start(controller) {
      for (const word of words) {
        const data = JSON.stringify({ text: word + " " });
        controller.enqueue(encoder.encode(`data: ${data}\n\n`));
        await new Promise((r) => setTimeout(r, 30));
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
}

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  let profile = DEMO_PROFILE;

  if (!DEMO_MODE) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }
    const { data } = await supabase
      .from("profiles")
      .select("life_path, sun_sign, chinese_animal, display_name, birth_date, tier_level, tier_key")
      .eq("id", user.id)
      .single();
    if (data) profile = { ...DEMO_PROFILE, ...data };
  }

  // No real Anthropic key — stream a realistic-looking demo response
  if (!KEY_IS_REAL) {
    const lastUserMessage = messages.filter((m: { role: string }) => m.role === "user").pop()?.content ?? "";
    const demoResponse = `As a Life Path ${profile.life_path} — the ${LIFE_PATH_MEANINGS[profile.life_path]?.title} — moving through the ${getSunSign((profile.birth_date ?? "1988-11-22").split("-").map(Number)[1], (profile.birth_date ?? "1988-11-22").split("-").map(Number)[2]).sign} lens, and carrying the ${getChineseAnimal((profile.birth_date ?? "1988-11-22").split("-").map(Number)[0]).animal}'s energy, your question about "${lastUserMessage.slice(0, 40)}..." touches something important in your chart. The Oracle sees the intersection of your drive for liberation (Life Path ${profile.life_path}) with the Scorpionic need to go beneath the surface. This is where your growth lives — not in comfort, but in the honest encounter with what you have avoided. Add your real Anthropic API key to .env.local to receive a full personalized response.`;
    return new Response(makeFallbackStream(demoResponse), {
      headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" },
    });
  }

  const anthropic = new Anthropic({ apiKey: ANTHROPIC_KEY });
  const systemPrompt = buildSystemPrompt(profile);

  const stream = await anthropic.messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: systemPrompt,
    messages: messages.map((m: { role: string; content: string }) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          const data = JSON.stringify({ text: event.delta.text });
          controller.enqueue(encoder.encode(`data: ${data}\n\n`));
        }
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" },
  });
}
