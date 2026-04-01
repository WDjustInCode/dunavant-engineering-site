import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, company, phone, email, projectType, location, startDate, message } = body;

  const { error } = await resend.emails.send({
    from: "Bid Request <onboarding@resend.dev>",
    to: ["justblocker@icloud.com"],
    replyTo: email,
    subject: `Bid Request — ${projectType}`,
    text: [
      `Name: ${name}`,
      `Company: ${company || "—"}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Project Type: ${projectType}`,
      `Location: ${location}`,
      `Estimated Start: ${startDate || "—"}`,
      ``,
      `Project Description:`,
      message,
    ].join("\n"),
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
