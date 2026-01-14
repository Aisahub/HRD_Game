import { NextResponse } from "next/server";

import { readSheetRows } from "@/lib/googleSheets";
import { setSessionCookie } from "@/lib/session";

type LoginRequest = {
  id: string;
  password: string;
};

export async function POST(request: Request) {
  let payload: LoginRequest;

  try {
    payload = (await request.json()) as LoginRequest;
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  const { id, password } = payload;

  if (typeof id !== "string" || typeof password !== "string") {
    return NextResponse.json(
      { error: "id and password are required" },
      { status: 400 },
    );
  }

  const rows = await readSheetRows("계정");
  const dataRows = rows.slice(1);
  const matched = dataRows.find((row) => row[0] === id && row[1] === password);

  if (!matched) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true, userId: id });
  setSessionCookie(response, id);

  return response;
}
