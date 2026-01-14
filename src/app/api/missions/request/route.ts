import { NextResponse } from "next/server";

import { appendSheetRow } from "@/lib/googleSheets";
import { getSessionUserId } from "@/lib/session";

type RequestPayload = {
  missionTitle: string;
  note?: string;
};

export async function POST(request: Request) {
  const userId = await getSessionUserId();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let payload: RequestPayload;

  try {
    payload = (await request.json()) as RequestPayload;
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  const { missionTitle, note } = payload;

  if (typeof missionTitle !== "string" || missionTitle.trim().length === 0) {
    return NextResponse.json(
      { error: "missionTitle is required" },
      { status: 400 },
    );
  }

  const normalizedNote = typeof note === "string" ? note : "";

  await appendSheetRow("미션승인", [
    missionTitle,
    userId,
    "승인요청",
    normalizedNote,
  ]);

  return NextResponse.json({ ok: true });
}
