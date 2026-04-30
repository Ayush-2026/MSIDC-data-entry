import { getAllRows } from "../../lib/sheets";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sheetName = searchParams.get("sheet");
    if (!sheetName) return NextResponse.json({ error: "Missing sheet param" }, { status: 400 });
    const rows = await getAllRows(sheetName);
    return NextResponse.json({ success: true, data: rows, count: rows.length });
  } catch (error) {
    console.error("Fetch error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export const dynamic = "force-dynamic";
