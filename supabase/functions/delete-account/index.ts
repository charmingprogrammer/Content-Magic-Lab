import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUser = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } },
    );

    const { data: userData, error: userErr } =
      await supabaseUser.auth.getUser();
    if (userErr || !userData.user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const admin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const userId = userData.user.id;

    const cleanupTables = ["payments", "subscriptions"];
    for (const table of cleanupTables) {
      const { error } = await admin.from(table).delete().eq("user_id", userId);
      if (error && error.code !== "42P01") {
        console.error(`${table} cleanup error`, error);
        return new Response(
          JSON.stringify({ error: "Failed to delete account data" }),
          {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          },
        );
      }
    }

    const { error: profileByIdError } = await admin
      .from("profiles")
      .delete()
      .eq("id", userId);
    if (
      profileByIdError &&
      profileByIdError.code !== "42703" &&
      profileByIdError.code !== "42P01"
    ) {
      console.error("profiles cleanup error", profileByIdError);
      return new Response(
        JSON.stringify({ error: "Failed to delete account data" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    const { error: userByIdError } = await admin
      .from("users")
      .delete()
      .eq("id", userId);
    if (
      userByIdError &&
      userByIdError.code !== "42703" &&
      userByIdError.code !== "42P01"
    ) {
      console.error("users cleanup error", userByIdError);
      return new Response(
        JSON.stringify({ error: "Failed to delete account data" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    const { error: deleteUserError } =
      await admin.auth.admin.deleteUser(userId);
    if (deleteUserError) {
      console.error("auth user delete error", deleteUserError);
      return new Response(JSON.stringify({ error: "Failed to delete user" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
