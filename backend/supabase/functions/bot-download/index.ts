// bot-download: gated download for the PRIVATE bots storage bucket.
// Approved bots: anyone (redirect to short-lived signed URL).
// Pending/rejected: owner or moderator only.
// Deploy: supabase functions deploy bot-download
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.47.10";

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  if (!id) return new Response("Missing id", { status: 400 });

  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const { data: bot } = await admin.from("bots").select("*").eq("id", id).maybeSingle();
  if (!bot) return new Response("Not found", { status: 404 });

  // caller identity (anon allowed for approved)
  let uid: string | null = null;
  const auth = req.headers.get("Authorization");
  if (auth) {
    const userClient = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: auth } },
    });
    const { data } = await userClient.auth.getUser();
    uid = data.user?.id ?? null;
  }
  let isMod = false;
  if (uid) {
    const { data: p } = await admin.from("profiles").select("role").eq("id", uid).maybeSingle();
    isMod = !!p && ["moderator", "admin"].includes(p.role);
  }
  const allowed = bot.status === "approved" || bot.owner_id === uid || isMod;
  if (!allowed) return new Response("Not approved / not authorised", { status: 403 });

  await admin.rpc("increment_bot_downloads", { bot: id });
  const { data: signed } = await admin.storage.from("bots").createSignedUrl(bot.xml_path, 120, {
    download: `openbot-vault-${bot.title.replace(/[^\w-]+/g, "_")}.xml`,
  });
  if (!signed?.signedUrl) return new Response("Storage error", { status: 502 });
  return Response.redirect(signed.signedUrl, 302);
});
