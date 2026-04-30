import { appendRow } from "../../lib/sheets";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { sheetName, data } = await request.json();
    if (!sheetName || !data) return NextResponse.json({ error: "Missing sheetName or data" }, { status: 400 });
    const result = await appendRow(sheetName, data);
    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error("Submit error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
