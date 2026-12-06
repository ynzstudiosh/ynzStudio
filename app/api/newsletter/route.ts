import { NextRequest, NextResponse } from "next/server";

interface NewsletterRequestBody {
  email?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as NewsletterRequestBody;
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // TODO: Connect to your email provider (e.g., Resend, ConvertKit, Postmark, Mailchimp)
    // await resend.contacts.create({ email, audienceId: process.env.RESEND_AUDIENCE_ID! });

    return NextResponse.json(
      { ok: true, message: "Thanks, you're on the list." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
