export async function POST(req: Request) {

  try {

   const { email, url } = await req.json();

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "PhishGuard AI",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "user",
              content: `
Analyze this email for phishing.

Return ONLY in this format:

Risk Score:
X/10

Status:
🚨 Likely Phishing
OR
✅ Safe

Explanation:
Give a short explanation only.

Do NOT repeat the email.
Do NOT add extra text.

EMAIL:
${email}

URL:
${url}
`,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    console.log("OPENROUTER RESPONSE:", data);

    if (data.error) {
      return Response.json({
        result: data.error.message,
      });
    }

    return Response.json({
      result: data.choices[0].message.content,
    });

  } catch (error: any) {

    console.log("OPENROUTER ERROR:", error);

    return Response.json({
      result: "AI Error",
    });

  }
}