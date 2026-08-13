import { NextRequest, NextResponse } from "next/server";
import { clearAdminSession } from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    await clearAdminSession();

    return NextResponse.json(
      { success: true, message: "Déconnexion réussie" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur de déconnexion:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
