import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import type { Database } from "@/lib/database.types";
import { getSupabaseEnv } from "@/lib/env";

export async function createServerSupabaseClient() {
  const env = getSupabaseEnv();

  if (!env) {
    throw new Error("Supabase er ikke konfigurert.");
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(env.url, env.key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components kan ikke alltid skrive cookies. Proxy tar seg av refresh.
        }
      },
    },
  });
}
