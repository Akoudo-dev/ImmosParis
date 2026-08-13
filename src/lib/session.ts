import { cookies } from "next/headers";
import { ADMIN_SECRET, ADMIN_CREDENTIALS, SESSION_DURATION } from "./auth";

const ADMIN_SESSION_COOKIE = "admin_session";

export async function setAdminSession(username: string) {
  const cookieStore = await cookies();
  const expiresAt = Date.now() + SESSION_DURATION;
  
  const sessionData = {
    username,
    timestamp: Date.now(),
    expiresAt,
  };
  
  // En production, signer le cookie avec une clé secrète
  const sessionToken = Buffer.from(JSON.stringify(sessionData)).toString("base64");
  
  cookieStore.set(ADMIN_SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_DURATION / 1000,
    path: "/",
  });
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  
  if (!token) {
    return null;
  }
  
  try {
    const sessionData = JSON.parse(Buffer.from(token, "base64").toString("utf-8"));
    
    // Vérifier si la session n'a pas expiré
    if (sessionData.expiresAt < Date.now()) {
      await clearAdminSession();
      return null;
    }
    
    return sessionData;
  } catch (error) {
    console.error("Erreur de session:", error);
    return null;
  }
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function validateAdminCredentials(username: string, password: string) {
  // En production, comparer avec un hash bcrypt
  return (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  );
}
