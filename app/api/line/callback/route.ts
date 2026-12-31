import { randomBytes, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { createClient } from "@/lib/supabase-server";
import { exchangeLineCode, fetchLineProfile, lineCallbackUrl, safeInternalPath, type LinePortal } from "@/lib/line";

type OAuthState = { state: string; mode: "connect" | "login"; portal: LinePortal; next: string };

function errorRedirect(origin: string, code: string, fallback = "/login") {
  const target = new URL(safeInternalPath(fallback, "/login"), origin);
  target.searchParams.set("line", code);
  return NextResponse.redirect(target);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const store = await cookies();
  const raw = store.get("vaultex_line_oauth")?.value;
  store.delete("vaultex_line_oauth");
  let saved: OAuthState | null = null;
  try { saved = raw ? JSON.parse(raw) as OAuthState : null; } catch { saved = null; }
  const code = url.searchParams.get("code");
  const oauth = saved;
  // 連携モードの失敗はログイン画面ではなく、開始した画面（マイページ等）へ理由付きで戻す
  const backTo = oauth?.mode === "connect" ? safeInternalPath(oauth.next) : "/login";
  if (!oauth || url.searchParams.get("state") !== oauth.state) return errorRedirect(url.origin, "invalid_state", backTo);
  // LINE側で許可しなかった場合などは code なしで error が返る
  if (url.searchParams.get("error") || !code) return errorRedirect(url.origin, "cancelled", backTo);
  try {
    const token = await exchangeLineCode(code, lineCallbackUrl(url.origin));
    const profile = await fetchLineProfile(token.access_token);
    const admin = createAdminClient();
    if (saved.mode === "connect") {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return errorRedirect(url.origin, "login_required", `/login?next=${encodeURIComponent(saved.next)}`);
      if (user.app_metadata.line_only) return errorRedirect(url.origin, "line_only", saved.next);
      const { data: occupied, error: occupiedError } = await admin.from("line_account_connections").select("user_id,portal").eq("line_user_id", profile.userId).maybeSingle();
      if (occupiedError) throw occupiedError;
      if (occupied && occupied.user_id !== user.id) return errorRedirect(url.origin, "already_connected", saved.next);
      if (occupied) {
        // 同じアカウントで別ポータル（家族用など）に連携済みの場合は、このポータルへ付け替える
        const { error } = await admin.from("line_account_connections").update({
          portal: saved.portal, display_name: profile.displayName ?? null, updated_at: new Date().toISOString(),
        }).eq("line_user_id", profile.userId);
        if (error) throw error;
        const destination = new URL(safeInternalPath(saved.next), url.origin);
        destination.searchParams.set("line", "connected");
        return NextResponse.redirect(destination);
      }
      const { error } = await admin.from("line_account_connections").upsert({
        user_id: user.id, line_user_id: profile.userId, portal: saved.portal,
        display_name: profile.displayName ?? null, updated_at: new Date().toISOString(),
      }, { onConflict: "user_id,portal" });
      if (error) throw error;
      const destination = new URL(safeInternalPath(saved.next), url.origin);
      destination.searchParams.set("line", "connected");
      return NextResponse.redirect(destination);
    }

    const { data: connection, error: lookupError } = await admin.from("line_account_connections").select("user_id,portal").eq("line_user_id", profile.userId).maybeSingle();
    if (lookupError) throw lookupError;
    if (!connection && saved.next === "/join" && saved.portal === "athlete") {
      const ticket = randomBytes(32).toString("hex");
      const { error } = await admin.from("line_join_tickets").upsert({
        line_id: profile.userId, token_hash: createHash("sha256").update(ticket).digest("hex"),
        expires_at: new Date(Date.now() + 900000).toISOString(),
      }, { onConflict: "line_id" });
      if (error) throw error;
      store.set("line_join", ticket, { httpOnly: true, sameSite: "lax", secure: url.protocol === "https:", path: "/join", maxAge: 900 });
      return NextResponse.redirect(new URL("/join", url.origin));
    }
    if (!connection) return errorRedirect(url.origin, "not_connected");
    const { data: userResult, error: userError } = await admin.auth.admin.getUserById(connection.user_id);
    const email = userResult.user?.email;
    if (userError || !email) throw userError ?? new Error("Email missing");
    const { data: link, error: linkError } = await admin.auth.admin.generateLink({ type: "magiclink", email });
    if (linkError) throw linkError;
    const supabase = await createClient();
    const { error: verifyError } = await supabase.auth.verifyOtp({ type: "magiclink", token_hash: link.properties.hashed_token });
    if (verifyError) throw verifyError;
    const fallback = connection.portal === "family" ? "/family" : "/mypage";
    return NextResponse.redirect(new URL(saved.next === "/join" ? fallback : safeInternalPath(saved.next, fallback), url.origin));
  } catch (error) {
    console.error("LINE OAuth failed", { message: error instanceof Error ? error.message : "unknown" });
    return errorRedirect(url.origin, "failed", backTo);
  }
}
