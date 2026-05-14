import { NextRequest, NextResponse } from "next/server";
import { getAdminClient } from "@/lib/supabase";

function checkPassword(req: NextRequest): boolean {
  const pass = req.headers.get("x-admin-password");
  return pass === process.env.ADMIN_PASSWORD;
}

export async function GET(req: NextRequest) {
  if (!checkPassword(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const client = getAdminClient();
  if (!client) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }
  const { data, error } = await client
    .from("prospective_students_2026")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ leads: data });
}

export async function PATCH(req: NextRequest) {
  if (!checkPassword(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const client = getAdminClient();
  if (!client) return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });

  const { id, status } = await req.json();
  const { error } = await client
    .from("prospective_students_2026")
    .update({ status })
    .eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
