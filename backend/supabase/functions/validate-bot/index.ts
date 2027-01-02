// validate-bot: server-side safety/structure report for an uploaded Deriv XML.
// Deploy: supabase functions deploy validate-bot
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.47.10";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function sha1(text: string): Promise<string> {
  const data = new TextEncoder().encode(text.replace(/>\s+</g, "><").trim());
  const buf = await crypto.subtle.digest("SHA-1", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const { xml } = await req.json();
    if (typeof xml !== "string" || xml.length < 50) {
      return Response.json({ error: "Missing/invalid xml" }, { status: 400, headers: CORS });
    }
    if (xml.length > 2 * 1024 * 1024) {
      return Response.json({ error: "File exceeds 2 MB" }, { status: 413, headers: CORS });
    }
    const errors: string[] = [];
    const warnings: string[] = [];
    if (!/<xml[\s>]/i.test(xml)) errors.push("Root element is not <xml>.");
    if (!/trade_definition|before_purchase|<block type="trade"/.test(xml))
      errors.push("No Deriv/Binary Bot trade blocks found.");
    if (/\b\d{8,10}:[A-Za-z0-9_-]{30,}\b/.test(xml))
      errors.push("Embedded Telegram-style token detected.");
    if (/api[_-]?key|secret|password/i.test(xml) && /[A-Za-z0-9]{24,}/.test(xml))
      warnings.push("Possible API key/secret embedded.");

    const martingale = /martingale|recovery multiplier/i.test(xml);
    const hasSL = /stop.?loss|max.?loss/i.test(xml);
    const hasTP = /take.?profit/i.test(xml);
    let grade = "C";
    if (!martingale && hasSL) grade = "A";
    else if (martingale && hasSL) grade = "B";
    else if (martingale && !hasSL) grade = "D";

    let family = "other";
    if (/DIGITEVEN|DIGITODD|evenodd/i.test(xml)) family = "evenodd";
    else if (/DIGITOVER|DIGITUNDER|overunder/i.test(xml)) family = "overunder";
    else if (/DIGITMATCH|DIGITDIFF|matchesdiffers/i.test(xml)) family = "matchesdiffers";
    else if (/CALL|PUT|risefall|callput/i.test(xml)) family = "risefall";

    const symbol = xml.match(/SYMBOL_LIST">([^<]+)</)?.[1] ?? null;
    const externalUrls = [...new Set(xml.match(/https?:\/\/[^\s"'<>]+/g) ?? [])]
      .filter((u) => !/w3\.org|blockly|deriv\.com|github\.com\/deriv-com/.test(u))
      .slice(0, 20);

    return Response.json({
      ok: errors.length === 0,
      errors, warnings, grade, family, symbol, martingale, hasSL, hasTP,
      externalUrls, hash: await sha1(xml),
    }, { headers: { ...CORS, "Content-Type": "application/json" } });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500, headers: CORS });
  }
});
