import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const s = (n: number) => z.string().max(n).default("");
const schema = z.object({
  visitor_id: z.string().min(4).max(64),
  session_id: z.string().min(4).max(64),
  event: z.enum(["pageview", "form_open", "form_submit"]).default("pageview"),
  path: s(200),
  referrer: s(300),
  utm_source: s(100),
  device: s(20),
  browser: s(30),
  language: s(20),
});

export const Route = createFileRoute("/api/public/track")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const len = Number(request.headers.get("content-length") ?? "0");
        if (len > 4096) return new Response(null, { status: 413 });
        const parsed = schema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return new Response(null, { status: 400 });
        const country = request.headers.get("cf-ipcountry") ?? "";
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin
          .from("page_views")
          .insert({ ...parsed.data, country: country.slice(0, 8) });
        if (error) console.error(`track insert failed: ${error.message}`);
        return new Response(null, { status: 204 });
      },
    },
  },
});
