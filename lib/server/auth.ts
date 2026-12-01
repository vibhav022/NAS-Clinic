import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getDataDir, readDatabase, type StoredAdmin } from "./store";

export const ADMIN_COOKIE_NAME = "nas_admin_token";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionAdmin {
  id: string;
  name: string;
  email: string;
  role: "clinic_admin" | "super_admin";
}

async function getSessionSecret(): Promise<string> {
  const configured =
    process.env.ADMIN_SESSION_SECRET?.trim() || process.env.JWT_SECRET?.trim();
  if (configured && configured.length >= 32) {
    return configured;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "ADMIN_SESSION_SECRET (or JWT_SECRET) of at least 32 characters is required in production."
    );
  }

  // In development, persist a generated random secret in .data so sessions survive dev reloads
  const secretPath = path.join(getDataDir(), ".session-secret");
  try {
    const existing = (await fs.readFile(secretPath, "utf8")).trim();
    if (existing.length >= 32) return existing;
  } catch {
    // ignore missing file
  }
  await fs.mkdir(getDataDir(), { recursive: true });
  const generated = crypto.randomBytes(32).toString("hex");
  await fs.writeFile(secretPath, generated, { mode: 0o600 });
  return generated;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash.startsWith("scrypt:")) return false;
  const parts = storedHash.split(":");
  if (parts.length !== 3) return false;
  const [, salt, expectedHex] = parts;
  const actualBuf = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, "hex");
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

interface TokenPayload {
  sub: string;
  role: "clinic_admin" | "super_admin";
  exp: number;
}

export async function signAdminToken(admin: StoredAdmin): Promise<string> {
  const secret = await getSessionSecret();
  const payload: TokenPayload = {
    sub: admin._id,
    role: admin.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("base64url");
  return `${body}.${sig}`;
}

export async function verifyAdminToken(
  token: string
): Promise<TokenPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  try {
    const secret = await getSessionSecret();
    const expectedSig = crypto
      .createHmac("sha256", secret)
      .update(body)
      .digest("base64url");
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8")
    ) as TokenPayload;
    if (!payload.sub || !payload.exp) return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getAuthenticatedAdmin(): Promise<SessionAdmin | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = await verifyAdminToken(token);
  if (!payload) return null;

  const db = await readDatabase();
  const admin = db.admins.find((a) => a._id === payload.sub && a.isActive);
  if (!admin) return null;

  return {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  };
}

export async function requireAdmin(): Promise<
  { admin: SessionAdmin; errorResponse?: never } | { admin?: never; errorResponse: NextResponse }
> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return {
      errorResponse: NextResponse.json(
        {
          success: false,
          error: {
            code: "UNAUTHENTICATED",
            message: "Authentication required or session expired. Please sign in.",
          },
        },
        {
          status: 401,
          headers: { "Cache-Control": "no-store, private" },
        }
      ),
    };
  }
  return { admin };
}

export function privateJson(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store, private",
    },
  });
}

export function publicNoStoreJson(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export function buildSessionCookieOptions(
  maxAge = SESSION_TTL_SECONDS,
  isHttps = process.env.NODE_ENV === "production"
) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: isHttps,
    maxAge,
  };
}

export function isHttpsRequest(request: Request): boolean {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) {
    return forwarded.split(",")[0].trim() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return process.env.NODE_ENV === "production";
  }
}
