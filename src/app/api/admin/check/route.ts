import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/session";

export async function GET(request: NextRequest) {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { 
        authenticated: true, 
        user: { username: session.username } 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur de vérification:", error);
    return NextResponse.json(
      { authenticated: false },
      { status: 500 }
    );
  }
}
