import { site } from "@/data";
import { badRequest, readStrings } from "@/lib/body";

export async function POST(req: Request) {
  const body = await readStrings(req, "name", "email", "message", "website");
  if (!body) return badRequest("Invalid request.");
  const { name, email, message, website } = body;

  // Hidden field that only bots fill in.
  if (website) return Response.json({ sent: true });

  if (!name || name.length > 100) return badRequest("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return badRequest("Please enter a valid email address.");
  if (!message || message.length > 5000) return badRequest("Please enter a message of up to 5,000 characters.");

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ sent: false, reason: "not-configured" });

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [site.email],
        reply_to: email,
        subject: `Portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
        text: `${message}\n\nFrom: ${name} <${email}>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return Response.json({ sent: true });
    console.error("Resend rejected the message:", res.status, await res.text());
  } catch (err) {
    console.error("Could not reach Resend:", err);
  }
  return Response.json({ error: "The message could not be sent." }, { status: 502 });
}
