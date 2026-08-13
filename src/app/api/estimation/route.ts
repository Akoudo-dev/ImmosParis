import { NextResponse } from "next/server";

interface EstimationPayload {
  type?: string;
  arrondissement?: string;
  surface?: string;
  rooms?: string;
  name?: string;
  email?: string;
  phone?: string;
}

export async function POST(request: Request) {
  let body: EstimationPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corps de requête invalide." },
      { status: 400 }
    );
  }

  const { name, email, surface } = body;

  if (!name || !name.trim()) {
    return NextResponse.json({ error: "Le nom est requis." }, { status: 400 });
  }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json(
      { error: "Une adresse e-mail valide est requise." },
      { status: 400 }
    );
  }
  if (!surface || Number(surface) <= 0) {
    return NextResponse.json(
      { error: "La surface doit être un nombre positif." },
      { status: 400 }
    );
  }

  // In production, this would route the request to the agency covering
  // `arrondissement` and log a lead in the CRM. Logged here for the demo.
  console.log("[ImmosParis] Nouvelle demande d'estimation", {
    ...body,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
