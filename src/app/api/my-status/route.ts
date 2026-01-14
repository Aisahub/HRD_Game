import { NextResponse } from "next/server";

import { readSheetRows } from "@/lib/googleSheets";
import { getSessionUserId } from "@/lib/session";

type MissionStatus = {
  missionTitle: string;
  status: string;
  note: string;
};

export async function GET() {
  const userId = await getSessionUserId();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await readSheetRows("미션승인");
  const dataRows = rows.slice(1);
  const statuses: MissionStatus[] = dataRows
    .filter((row) => row[1] === userId)
    .map((row) => ({
      missionTitle: row[0] ?? "",
      status: row[2] ?? "승인요청",
      note: row[3] ?? "",
    }))
    .filter((status) => status.missionTitle.trim().length > 0);

  return NextResponse.json({ statuses });
}
