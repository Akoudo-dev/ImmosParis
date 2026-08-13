import { NextRequest, NextResponse } from "next/server";
import { setAdminSession, validateAdminCredentials } from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Identifiants manquants" },
        { status: 400 }
      );
    }

    const isValid = await validateAdminCredentials(username, password);

    if (!isValid) {
      return NextResponse.json(
        { error: "Identifiants invalides" },
        { status: 401 }
      );
    }

    await setAdminSession(username);

    return NextResponse.json(
      { success: true, message: "Connexion réussie" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur de connexion:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
