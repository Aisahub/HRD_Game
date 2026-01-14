import "server-only";

import { readSheetRows } from "@/lib/googleSheets";
import { getSessionUserId } from "@/lib/session";

type AccountRow = {
  userId: string;
  role: string | null;
};

async function getAccountRow(userId: string): Promise<AccountRow | null> {
  const rows = await readSheetRows("계정");
  const dataRows = rows.slice(1);
  const match = dataRows.find((row) => row[0] === userId);

  if (!match) {
    return null;
  }

  const roleValue = match[2];
  return {
    userId,
    role: typeof roleValue === "string" && roleValue.trim().length > 0
      ? roleValue.trim()
      : null,
  };
}

export async function requireAdminUserId(): Promise<string | null> {
  const userId = await getSessionUserId();

  if (!userId) {
    return null;
  }

  const account = await getAccountRow(userId);

  if (!account?.role) {
    return null;
  }

  const normalizedRole = account.role.toLowerCase();
  if (normalizedRole === "admin" || account.role === "관리자") {
    return userId;
  }

  return null;
}
