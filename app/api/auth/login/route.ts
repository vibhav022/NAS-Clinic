import { NextResponse } from "next/server";
import { z } from "zod";
import {
  buildSessionCookieOptions,
  isHttpsRequest,
  privateJson,
  signAdminToken,
  verifyPassword,
} from "@/lib/server/auth";
import { readDatabase } from "@/lib/server/store";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Valid email is required."),
  password: z.string().min(1, "Password is required."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message:
              parsed.error.issues[0]?.message ?? "Invalid login credentials.",
          },
        },
        400
      );
    }

    const db = await readDatabase();
    const admin = db.admins.find(
      (a) => a.email === parsed.data.email && a.isActive
    );

    if (!admin || !verifyPassword(parsed.data.password, admin.passwordHash)) {
      return privateJson(
        {
          success: false,
          error: {
            code: "INVALID_CREDENTIALS",
            message: "Invalid email or password.",
          },
        },
        401
      );
    }

    const token = await signAdminToken(admin);
    const response = NextResponse.json(
      {
        success: true,
        data: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
        },
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store, private" },
      }
    );

    response.cookies.set({
      ...buildSessionCookieOptions(undefined, isHttpsRequest(request)),
      value: token,
    });

    return response;
  } catch (error) {
    console.error("[auth/login] error:", error);
    return privateJson(
      {
        success: false,
        error: {
          code: "INTERNAL_ERROR",
          message: "Unable to process sign-in right now.",
        },
      },
      500
    );
  }
}
