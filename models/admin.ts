
import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function getAdminClient(request: NextRequest) {
  try {
    const token = request.cookies.get("fizzora_access_token")?.value;

    if (!token) return null;

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key) {
      throw new Error("Supabase environment variables are missing.");
    }

    const client = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    });

    const { data, error } = await client.auth.getUser(token);

    if (error || !data.user) {
      console.error("AUTH ERROR:", error?.message);
      return null;
    }

    if (data.user.app_metadata?.role !== "admin") {
      console.error("Admin role not found.");
      return null;
    }

    return client;
  } catch (error) {
    console.error("ADMIN ERROR:", error);
    return null;
  }
}
