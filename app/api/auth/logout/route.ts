import { NextResponse } from "next/server";
import { buildSessionCookieOptions, isHttpsRequest } from "@/lib/server/auth";

export async function POST(request: Request) {
  const response = NextResponse.json(
    { success: true, data: { loggedOut: true } },
    {
      status: 200,
      headers: { "Cache-Control": "no-store, private" },
    }
  );
  response.cookies.set({
    ...buildSessionCookieOptions(0, isHttpsRequest(request)),
    value: "",
  });
  return response;
}
