import { Resend } from "resend";

export const runtime = "nodejs";

const recipient = "sharduldhanokar@gmail.com";

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" })[character] ?? character);
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return Response.json({ error: "Email delivery is not configured." }, { status: 503 });

  try {
    const { name, email, message, website } = await request.json();
    if (website) return Response.json({ ok: true });
    if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string" || !name.trim() || !email.trim() || !message.trim()) {
      return Response.json({ error: "Please complete all fields." }, { status: 400 });
    }
    if (!/^\S+@\S+\.\S+$/.test(email) || message.length > 5000) return Response.json({ error: "Please use a valid email and a shorter message." }, { status: 400 });

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Shardul Portfolio <onboarding@resend.dev>",
      to: [recipient],
      replyTo: email.trim(),
      subject: `Portfolio enquiry from ${name.trim()}`,
      html: `<h2>New portfolio enquiry</h2><p><strong>Name:</strong> ${escapeHtml(name.trim())}</p><p><strong>Email:</strong> ${escapeHtml(email.trim())}</p><p><strong>Message:</strong></p><p>${escapeHtml(message.trim()).replace(/\n/g, "<br />")}</p>`,
    });
    if (error) return Response.json({ error: "Email could not be sent. Please try again shortly." }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
