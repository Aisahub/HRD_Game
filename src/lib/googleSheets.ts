import "server-only";

import { google } from "googleapis";

const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";

type ServiceAccountCredentials = {
  client_email: string;
  private_key: string;
};

function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not set`);
  }
  return value;
}

function getServiceAccountCredentials(): ServiceAccountCredentials {
  const rawJson = getEnvVar("GOOGLE_SERVICE_ACCOUNT_JSON");
  let parsed: Record<string, unknown>;

  try {
    parsed = JSON.parse(rawJson) as Record<string, unknown>;
  } catch (error) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_JSON is invalid JSON");
  }

  const clientEmail = parsed.client_email;
  const privateKey = parsed.private_key;

  if (typeof clientEmail !== "string" || typeof privateKey !== "string") {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_JSON missing credentials");
  }

  return {
    client_email: clientEmail,
    private_key: privateKey.replace(/\\n/g, "\n"),
  };
}

function getSpreadsheetId(): string {
  return getEnvVar("GOOGLE_SHEET_ID");
}

async function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: getServiceAccountCredentials(),
    scopes: [SHEETS_SCOPE],
  });

  return google.sheets({ version: "v4", auth });
}

export async function readSheetRows(sheetName: string): Promise<string[][]> {
  const sheets = await getSheetsClient();
  const spreadsheetId = getSpreadsheetId();
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${sheetName}!A:Z`,
  });

  const rows = response.data.values ?? [];
  return rows.map((row) => row.map((cell) => `${cell ?? ""}`));
}

type SheetRowWithIndex = {
  rowNumber: number;
  values: string[];
};

export async function readSheetRowsWithIndex(
  sheetName: string,
): Promise<SheetRowWithIndex[]> {
  const rows = await readSheetRows(sheetName);
  return rows.map((values, index) => ({
    rowNumber: index + 1,
    values,
  }));
}

export async function appendSheetRow(
  sheetName: string,
  row: string[],
): Promise<void> {
  const sheets = await getSheetsClient();
  const spreadsheetId = getSpreadsheetId();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${sheetName}!A:Z`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [row],
    },
  });
}

export async function updateSheetCell(
  sheetName: string,
  column: string,
  rowNumber: number,
  value: string,
): Promise<void> {
  const sheets = await getSheetsClient();
  const spreadsheetId = getSpreadsheetId();
  const range = `${sheetName}!${column}${rowNumber}`;

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range,
    valueInputOption: "RAW",
    requestBody: {
      values: [[value]],
    },
  });
}
