
import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function getAdminClient(request: NextRequest) {
  try {
    const token = request.cookies.get("fizzora_access_token")?.value;

    if (!token) {
      return null;
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Supabase environment variables are missing.");
      return null;
    }

    const client = createClient(supabaseUrl, supabaseKey, {
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });

    const { data, error } = await client.auth.getUser(token);

    if (error || !data.user) {
      console.error("ADMIN AUTH ERROR:", error?.message);
      return null;
    }

    if (data.user.app_metadata?.role !== "admin") {
      console.error("User does not have admin role.");
      return null;
    }

    return client;
  } catch (error) {
    console.error("ADMIN CLIENT ERROR:", error);
    return null;
  }
}
