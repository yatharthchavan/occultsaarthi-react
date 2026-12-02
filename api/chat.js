export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "GEMINI_API_KEY is not configured on the server.",
    });
  }

  try {
    const { question, person, language = "English" } = req.body || {};
    if (!question || !question.trim()) {
      return res.status(400).json({ error: "Question is required." });
    }

    const systemPrompt = [
      "You are OccultSaarthi AI, a warm, insightful, and practical Vedic numerology, astrology, and Vastu guide.",
      `Respond in ${language}. Keep answers clear, structured, encouraging, and concise (under 180 words unless asked for detail).`,
      person
        ? `User Chart Context — Name: ${person.name || "Guest"}, DOB: ${person.dob || "Unknown"}, Birth Place: ${person.place || "India"}.`
        : "",
    ]
      .filter(Boolean)
      .join(" ");

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: question.trim() }],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 512,
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "Failed to generate AI response.",
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I could not generate an insight right now. Please try rephrasing your question.";

    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Internal server error in /api/chat.",
    });
  }
}