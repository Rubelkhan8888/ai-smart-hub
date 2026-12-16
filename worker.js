const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (url.pathname !== "/generate" || request.method !== "POST") {
      return Response.json({ error: "Not found" }, { status: 404, headers: cors });
    }
    if (!env.GEMINI_API_KEY) return Response.json({ error: "Server API key is not configured." }, { status: 500, headers: cors });
    try {
      const body = await request.json();
      const tool = ["story", "script", "writer", "chat"].includes(body.tool) ? body.tool : "writer";
      const prompt = String(body.prompt || "").trim().slice(0, 5000);
      const language = String(body.language || "English").slice(0, 30);
      if (!prompt) return Response.json({ error: "Please enter a prompt." }, { status: 400, headers: cors });

      const instructions = {
        story: "Write an engaging, original story with a clear beginning, middle, and ending.",
        script: "Create a short-form video script with a strong hook, scene-by-scene visuals, voiceover, and a closing call to action.",
        writer: "Help the user write clear, useful, original content. Use headings or bullets when appropriate.",
        chat: "Answer the user's question clearly, helpfully, and accurately. If unsure, say so."
      };
      const contents = `${instructions[tool]}\nOutput language: ${language}.\nUser request:\n${prompt}`;
      const api = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      const upstream = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: contents }] }],
          generationConfig: { temperature: 0.8, maxOutputTokens: 1400 }
        })
      });
      const payload = await upstream.json();
      if (!upstream.ok) {
        return Response.json({ error: payload.error?.message || "Gemini API request failed." }, { status: upstream.status, headers: cors });
      }
      const text = payload.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
      return Response.json({ text }, { headers: { ...cors, "Content-Type": "application/json" } });
    } catch (err) {
      return Response.json({ error: "Could not process request. " + err.message }, { status: 500, headers: cors });
    }
  }
};