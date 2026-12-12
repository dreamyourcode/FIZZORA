
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  throw new Error("Supabase URL or Service Role Key is missing.");
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

async function makeAdmin() {
  const userId = "eea7ef80-20d5-4d9b-a25f-5990ae584da9";

  const { data, error } =
    await supabase.auth.admin.getUserById(userId);

  if (error) throw error;

  const existingMetadata = data.user.app_metadata || {};

  const { data: updated, error: updateError } =
    await supabase.auth.admin.updateUserById(userId, {
      app_metadata: {
        ...existingMetadata,
        role: "admin",
      },
    });

  if (updateError) throw updateError;

  console.log("Admin role successfully assigned!");
  console.log("Email:", updated.user.email);
  console.log("Role:", updated.user.app_metadata.role);
}

makeAdmin().catch((error) => {
  console.error("Error:", error.message);
  process.exitCode = 1;
});
