import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  context?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corps de requête invalide." },
      { status: 400 }
    );
  }

  const { name, email, phone, message, context } = body;

  if (!name || !name.trim()) {
    return NextResponse.json(
      { error: "Le nom est requis." },
      { status: 400 }
    );
  }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json(
      { error: "Une adresse e-mail valide est requise." },
      { status: 400 }
    );
  }

  // In production, this would send an email (e.g. via Resend/SendGrid) and/or
  // create a lead in a CRM. Logged here for the demo.
  console.log("[ImmosParis] Nouveau message de contact", {
    name,
    email,
    phone,
    message,
    context,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
