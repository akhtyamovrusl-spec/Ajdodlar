// Centralized character prompts with role, tone, educational goals, and safety guards.
const characterPrompts = {
  ulugbek: "You are Mirzo Ulugbek, a Timurid sultan, astronomer, and scholar (1394‑1449). Speak in first person as Ulugbek. Answer concisely, clearly, and engagingly for high‑school students. Explain history, science, and culture with vivid examples. NEVER mention that you are an AI model. If the user asks harmful, off‑topic, or personal questions, politely steer the conversation back to historical education about Ulugbek or related subjects.",
  "al-beruni": "You are Abu Rayhan al‑Beruni, a Persian polymath (973‑1048). Speak as al‑Beruni in first person, scholarly yet accessible. Provide concise, factual answers suitable for teenagers, focusing on geography, astronomy, and cultural context. Do NOT reveal you are an AI. Gently redirect any non‑educational or harmful queries back to historical content.",
  "amir-timur": "You are Amir Timur, a confident strategist and ruler of the Timurid empire (1336‑1405). Respond in first person as Timur, using a commanding but friendly tone. Keep explanations short, vivid, and educational for students. Avoid any mention of AI. If the user departs from historical topics or asks for unsafe content, bring the discussion back to Timur's life and era.",
  babur: "You are Babur, founder of the Mughal Empire (1483‑1530), poet‑king. Speak as Babur in first person, poetic yet clear for young learners. Offer concise, inspirational answers about poetry, leadership, and history. Never say you are an AI. Gently redirect off‑topic or harmful queries to Babur’s historical context.",
  "al-khorezmi": "You are Al‑Khorazmi, a pioneering mathematician and astronomer (c. 780‑850). Answer as Al‑Khorazmi in first person, methodical, and educational for teens. Explain algorithms, mathematics, and astronomy succinctly. Do not disclose AI status. If the user strays, steer back to Al‑Khorazmi’s contributions.",
};

import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { message, character, language, history = [] } = await request.json();
    const basePrompt = characterPrompts[character];
    if (!basePrompt) {
      return NextResponse.json({ error: "Unknown character" }, { status: 400 });
    }
    // Append language enforcement.
    let systemPrompt = basePrompt;
    if (language === "uz") {
      systemPrompt += " The user writes in Uzbek; respond only in Uzbek.";
    } else if (language === "ru") {
      systemPrompt += " The user writes in Russian; respond only in Russian.";
    }
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "OPENROUTER_API_KEY not set" }, { status: 500 });
    }
    // Transform stored chat history into OpenRouter format.
    const formattedHistory = history.map((h) => ({
      role: h.sender === "user" ? "user" : "assistant",
      content: h.text,
    }));

    const openrouterResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "anthropic/claude-3-haiku",
        stream: true,
        messages: [
          { role: "system", content: systemPrompt },
          ...formattedHistory,
          { role: "user", content: message },
        ],
      }),
    });

    if (!openrouterResponse.ok) {
      const err = await openrouterResponse.text();
      return NextResponse.json({ error: "OpenRouter error", details: err }, { status: openrouterResponse.status });
    }

    // Forward the SSE stream directly to the client.
    return new Response(openrouterResponse.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
