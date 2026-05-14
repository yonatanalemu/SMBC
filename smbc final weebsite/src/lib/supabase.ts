import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export function getAdminClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!supabaseUrl || !serviceKey) return null;
  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });
}

export async function saveProspectiveLead(
  contactInfo: string
): Promise<{ success: boolean; error?: string }> {
  if (!supabase) {
    console.warn("Supabase not configured — lead not saved.");
    return { success: true };
  }
  const { error } = await supabase
    .from("prospective_students_2026")
    .insert({
      contact_info: contactInfo,
      source_page: "secure_your_future_overlay",
      guide_sent: false,
      status: "priority_waitlist",
    });
  if (error) return { success: false, error: error.message };
  return { success: true };
}
