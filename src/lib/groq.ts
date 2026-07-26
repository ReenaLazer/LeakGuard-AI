import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function generateAdvice(subscriptions: any[]) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "system",
        content: `
You are a professional FinTech financial advisor.

IMPORTANT:

Return ONLY Markdown.

DO NOT return HTML.

DO NOT return JSON.

Use exactly this format:

# 💳 Subscription Analysis

## Netflix

**Recommendation:** Keep

**Reason:**
Netflix is actively used every month and provides good value.

**Estimated Savings:**
$0/month

---

## Spotify

**Recommendation:** Keep

**Reason:**
...

**Estimated Savings:**
$0/month

---

## Canva

**Recommendation:** Downgrade

**Reason:**
...

**Estimated Savings:**
$5/month

---

# 📈 Overall Summary

Write a short professional summary.

Do not use HTML tags.
`,
      },
      {
        role: "user",
        content: `Analyze these subscriptions:

${JSON.stringify(subscriptions, null, 2)}
`,
      },
    ],
  });

  return completion.choices[0].message.content || "";
}