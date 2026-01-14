import { NextResponse } from "next/server";

import { readSheetRows } from "@/lib/googleSheets";
import { getSessionUserId } from "@/lib/session";

type Mission = {
  title: string;
  description: string;
};

export async function GET() {
  const userId = await getSessionUserId();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await readSheetRows("미션");
  const dataRows = rows.slice(1);
  const missions: Mission[] = dataRows
    .map((row) => ({
      title: row[0] ?? "",
      description: row[1] ?? "",
    }))
    .filter((mission) => mission.title.trim().length > 0);

  return NextResponse.json({ missions });
}
