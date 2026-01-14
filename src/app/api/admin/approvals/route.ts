import { NextResponse } from "next/server";

import { readSheetRowsWithIndex, updateSheetCell } from "@/lib/googleSheets";
import { requireAdminUserId } from "@/lib/auth";

type ApprovalItem = {
  rowNumber: number;
  missionTitle: string;
  userId: string;
  status: string;
  note: string;
};

type UpdatePayload = {
  rowNumber: number;
  status: string;
};

export async function GET(request: Request) {
  const adminId = await requireAdminUserId();

  if (!adminId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const statusFilter = searchParams.get("status");
  const query = searchParams.get("query")?.trim() ?? "";

  const rows = await readSheetRowsWithIndex("미션승인");
  const approvals: ApprovalItem[] = rows
    .filter((row) => row.rowNumber > 1)
    .map((row) => ({
      rowNumber: row.rowNumber,
      missionTitle: row.values[0] ?? "",
      userId: row.values[1] ?? "",
      status: row.values[2] ?? "승인요청",
      note: row.values[3] ?? "",
    }))
    .filter((item) => item.missionTitle.trim().length > 0);

  const filtered = approvals.filter((item) => {
    const matchesStatus = statusFilter && statusFilter !== "전체"
      ? item.status === statusFilter
      : true;
    const matchesQuery = query.length > 0
      ? item.missionTitle.includes(query) || item.userId.includes(query)
      : true;
    return matchesStatus && matchesQuery;
  });

  return NextResponse.json({ approvals: filtered });
}

export async function POST(request: Request) {
  const adminId = await requireAdminUserId();

  if (!adminId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let payload: UpdatePayload;

  try {
    payload = (await request.json()) as UpdatePayload;
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  const { rowNumber, status } = payload;

  if (!Number.isInteger(rowNumber) || rowNumber < 2) {
    return NextResponse.json(
      { error: "rowNumber must be a valid data row" },
      { status: 400 },
    );
  }

  if (status !== "승인완료") {
    return NextResponse.json(
      { error: "Only 승인완료 is supported" },
      { status: 400 },
    );
  }

  await updateSheetCell("미션승인", "C", rowNumber, status);

  return NextResponse.json({ ok: true });
}
