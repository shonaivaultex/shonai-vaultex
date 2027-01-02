import { NextResponse } from "next/server";
import { createAdminClient, hasAdminKey } from "@/lib/supabase-admin";
import { sendLineMessage } from "@/lib/line";
import { encodeAction } from "@/lib/line-registration";

// Museなど外部の信頼できるクライアントから予定を受け付ける入口。
// Authorization: Bearer <MUSE_INTAKE_API_KEY> が必須。
// 予定を schedules に登録し、任意で announcements（公開お知らせ）作成と
// LINE連携済み会員への通知を行う。

type IntakeBody = {
  title?: string;
  starts_at?: string;
  ends_at?: string | null;
  location?: string | null;
  details?: string | null;
  schedule_type?: string;
  audience?: string;
  program_class?: string | null;
  announce?: boolean;
  announcement_title?: string;
  announcement_body?: string;
  notify_line?: boolean;
  resend_schedule_id?: number;
};

const SCHEDULE_TYPES = ["practice", "competition", "measurement", "other"];
const PROGRAM_CLASSES = ["ジュニア", "ユース", "エリート", "マスターズ"];

function unauthorized() {
  return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
}

export async function POST(request: Request) {
  const expected = process.env.MUSE_INTAKE_API_KEY;
  if (!expected) {
    return NextResponse.json({ ok: false, error: "intake_not_configured" }, { status: 503 });
  }
  const auth = request.headers.get("authorization") || "";
  if (auth !== `Bearer ${expected}`) return unauthorized();
  if (!hasAdminKey()) {
    return NextResponse.json({ ok: false, error: "admin_key_missing" }, { status: 503 });
  }

  let body: IntakeBody;
  try {
    body = (await request.json()) as IntakeBody;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // 既存予定のLINE通知だけを再送する（予定・お知らせは増やさない）。
  if (typeof body.resend_schedule_id === "number") {
    const supabase = createAdminClient();
    const { data: existing } = await supabase
      .from("schedules")
      .select("id,title,location,starts_at")
      .eq("id", body.resend_schedule_id)
      .maybeSingle();
    if (!existing) {
      return NextResponse.json({ ok: false, error: "schedule_not_found" }, { status: 404 });
    }
    const whenText = new Intl.DateTimeFormat("ja-JP", {
      timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", weekday: "short",
      hour: "2-digit", minute: "2-digit",
    }).format(new Date(existing.starts_at));
    const text = `${whenText}〜${existing.location ? `\n場所：${existing.location}` : ""}`;
    const { sent, failed } = await notifyLineWithJoinButton(supabase, existing.id, existing.title, text, new Date(existing.starts_at));
    return NextResponse.json({ ok: true, schedule_id: existing.id, line_sent: sent, line_failed: failed, resent: true });
  }

  const title = (body.title || "").trim();
  const startsAt = body.starts_at ? new Date(body.starts_at) : null;
  if (!title || title.length > 100 || !startsAt || Number.isNaN(startsAt.getTime())) {
    return NextResponse.json({ ok: false, error: "title_and_starts_at_required" }, { status: 400 });
  }
  const endsAt = body.ends_at ? new Date(body.ends_at) : null;
  if (endsAt && (Number.isNaN(endsAt.getTime()) || endsAt < startsAt)) {
    return NextResponse.json({ ok: false, error: "invalid_ends_at" }, { status: 400 });
  }
  const scheduleType = SCHEDULE_TYPES.includes(body.schedule_type || "")
    ? (body.schedule_type as string)
    : "practice";
  const audience = body.audience === "class" ? "class" : "all";
  const programClass =
    audience === "class" && PROGRAM_CLASSES.includes(body.program_class || "")
      ? (body.program_class as string)
      : null;
  if (audience === "class" && !programClass) {
    return NextResponse.json({ ok: false, error: "program_class_required" }, { status: 400 });
  }

  const supabase = createAdminClient();

  const { data: admins } = await supabase
    .from("user_roles")
    .select("user_id")
    .eq("role", "admin")
    .limit(1);
  const authorId = admins?.[0]?.user_id;
  if (!authorId) {
    return NextResponse.json({ ok: false, error: "admin_user_not_found" }, { status: 503 });
  }

  const { data: schedule, error: scheduleError } = await supabase
    .from("schedules")
    .insert({
      author_id: authorId,
      title,
      details: body.details?.slice(0, 2000) || null,
      location: body.location?.slice(0, 200) || null,
      starts_at: startsAt.toISOString(),
      ends_at: endsAt ? endsAt.toISOString() : null,
      schedule_type: scheduleType,
      audience,
      program_class: programClass,
    })
    .select("id")
    .single();
  if (scheduleError) {
    return NextResponse.json(
      { ok: false, error: "schedule_insert_failed", detail: scheduleError.message },
      { status: 500 },
    );
  }

  let announcementId: number | null = null;
  if (body.announce) {
    const annTitle = (body.announcement_title || `予定追加：${title}`).slice(0, 100);
    const annBody = (body.announcement_body || body.details || title).slice(0, 2000);
    const { data: announcement, error: annError } = await supabase
      .from("announcements")
      .insert({
        author_id: authorId,
        title: annTitle,
        body: annBody,
        audience,
        program_class: programClass,
        priority: "normal",
        is_public: true,
      })
      .select("id")
      .single();
    if (!annError) announcementId = announcement.id;
  }

  let lineSent = 0;
  let lineFailed = 0;
  if (body.notify_line) {
    const when = startsAt.toLocaleString("ja-JP", {
      timeZone: "Asia/Tokyo",
      month: "numeric",
      day: "numeric",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
    const text = `${when}〜${body.location ? `\n場所：${body.location}` : ""}${body.details ? `\n${body.details}` : ""}`;
    const result = await notifyLineWithJoinButton(supabase, schedule.id, title, text, startsAt);
    lineSent = result.sent;
    lineFailed = result.failed;
  }

  return NextResponse.json({
    ok: true,
    schedule_id: schedule.id,
    announcement_id: announcementId,
    line_sent: lineSent,
    line_failed: lineFailed,
  });
}

// 参加者（出欠回答）を読む入口。
// GET ?schedule_id=123 または ?date=YYYY-MM-DD（その日の予定すべて）
export async function GET(request: Request) {
  const expected = process.env.MUSE_INTAKE_API_KEY;
  if (!expected) {
    return NextResponse.json({ ok: false, error: "intake_not_configured" }, { status: 503 });
  }
  const auth = request.headers.get("authorization") || "";
  if (auth !== `Bearer ${expected}`) return unauthorized();
  if (!hasAdminKey()) {
    return NextResponse.json({ ok: false, error: "admin_key_missing" }, { status: 503 });
  }

  const url = new URL(request.url);
  const scheduleId = url.searchParams.get("schedule_id");
  const date = url.searchParams.get("date");
  const supabase = createAdminClient();

  let query = supabase
    .from("schedules")
    .select("id,title,location,starts_at,ends_at,schedule_type,audience,program_class")
    .order("starts_at")
    .limit(50);
  if (scheduleId) {
    query = query.eq("id", Number(scheduleId));
  } else if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    query = query
      .gte("starts_at", `${date}T00:00:00+09:00`)
      .lt("starts_at", `${date}T23:59:59+09:00`);
  } else {
    query = query.gte("starts_at", new Date().toISOString());
  }
  const { data: schedules, error } = await query;
  if (error) {
    return NextResponse.json({ ok: false, error: "schedule_read_failed", detail: error.message }, { status: 500 });
  }

  const ids = (schedules ?? []).map((s) => s.id);
  const { data: attendance } = ids.length
    ? await supabase
        .from("schedule_attendance")
        .select("schedule_id,user_id,status,comment,updated_at")
        .in("schedule_id", ids)
    : { data: [] };
  const userIds = [...new Set((attendance ?? []).map((a) => a.user_id))];
  const { data: players } = userIds.length
    ? await supabase.from("players").select("user_id,name,grade,program_class").in("user_id", userIds)
    : { data: [] };
  const nameByUser = new Map((players ?? []).map((p) => [p.user_id, p]));

  const result = (schedules ?? []).map((s) => {
    const rows = (attendance ?? []).filter((a) => a.schedule_id === s.id);
    const pick = (status: string) =>
      rows
        .filter((a) => a.status === status)
        .map((a) => ({
          name: nameByUser.get(a.user_id)?.name ?? "(名前未登録)",
          grade: nameByUser.get(a.user_id)?.grade ?? null,
          program_class: nameByUser.get(a.user_id)?.program_class ?? null,
          comment: a.comment,
        }));
    return {
      ...s,
      attending: pick("attending"),
      absent: pick("absent"),
      undecided: pick("undecided"),
      counts: {
        attending: rows.filter((a) => a.status === "attending").length,
        absent: rows.filter((a) => a.status === "absent").length,
        undecided: rows.filter((a) => a.status === "undecided").length,
      },
    };
  });

  return NextResponse.json({ ok: true, schedules: result });
}

// LINE連携済み会員へ「参加する」ボタン付きで通知する。
async function notifyLineWithJoinButton(
  supabase: ReturnType<typeof createAdminClient>,
  scheduleId: number,
  title: string,
  text: string,
  startsAt: Date,
) {
  const { data: connectionRows } = await supabase
    .from("line_account_connections")
    .select("user_id,line_user_id,portal")
    .eq("notify_schedule", true);
  // 退会・休会した会員には通知しない（LINE連携自体は残し、再開時にそのまま使える）。
  // 選手本人は member_status='active' のみ。保護者は active な選手と連携している場合のみ。
  const connectionUserIds = [...new Set((connectionRows ?? []).map((conn) => conn.user_id))];
  const { data: activePlayers } = connectionUserIds.length
    ? await supabase
        .from("players")
        .select("user_id")
        .in("user_id", connectionUserIds)
        .eq("member_status", "active")
    : { data: [] as { user_id: string }[] };
  const activeAthleteIds = new Set((activePlayers ?? []).map((player) => player.user_id));
  const familyGuardianIds = [
    ...new Set(
      (connectionRows ?? [])
        .filter((conn) => conn.portal === "family")
        .map((conn) => conn.user_id),
    ),
  ];
  const { data: familyLinks } = familyGuardianIds.length
    ? await supabase
        .from("guardian_athlete_links")
        .select("guardian_id,athlete_id")
        .in("guardian_id", familyGuardianIds)
        .eq("status", "active")
    : { data: [] as { guardian_id: string; athlete_id: string }[] };
  const linkedAthleteIds = [...new Set((familyLinks ?? []).map((link) => link.athlete_id))];
  const { data: linkedActivePlayers } = linkedAthleteIds.length
    ? await supabase
        .from("players")
        .select("user_id")
        .in("user_id", linkedAthleteIds)
        .eq("member_status", "active")
    : { data: [] as { user_id: string }[] };
  const linkedActiveAthleteIds = new Set(
    (linkedActivePlayers ?? []).map((player) => player.user_id),
  );
  const guardiansOfActiveAthletes = new Set(
    (familyLinks ?? [])
      .filter((link) => linkedActiveAthleteIds.has(link.athlete_id))
      .map((link) => link.guardian_id),
  );
  const connections = (connectionRows ?? []).filter((conn) =>
    conn.portal === "family"
      ? guardiansOfActiveAthletes.has(conn.user_id)
      : activeAthleteIds.has(conn.user_id),
  );
  const messagingSecret = process.env.LINE_MESSAGING_CHANNEL_SECRET;
  const messagingToken = process.env.LINE_MESSAGING_CHANNEL_ACCESS_TOKEN;
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://shonai-vaultex.vercel.app").replace(/\/$/, "");
  let sent = 0;
  let failed = 0;
  for (const conn of connections ?? []) {
    let ok = false;
    if (messagingSecret && messagingToken) {
      const expires = Math.min(startsAt.getTime(), Date.now() + 7 * 24 * 60 * 60_000);
      const response = await fetch("https://api.line.me/v2/bot/message/push", {
        method: "POST",
        headers: { Authorization: `Bearer ${messagingToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          to: conn.line_user_id,
          messages: [{
            type: "text",
            text: `予定追加：${title}\n${text}\n参加する場合は下のボタンを押してください。詳しくはアプリで確認できます。\n${appUrl}/mypage/schedules`,
            quickReply: { items: [
              { type: "action", action: { type: "postback", label: "参加する", data: encodeAction({ mode: "join", schedule: String(scheduleId), confirm: true, expires }, conn.line_user_id, messagingSecret), displayText: "参加する" } },
              { type: "action", action: { type: "uri", label: "詳しくはアプリで", uri: `${appUrl}/mypage/schedules` } },
            ] },
          }],
        }),
        cache: "no-store",
      }).catch(() => null);
      ok = Boolean(response?.ok);
    } else {
      const result = await sendLineMessage(conn.line_user_id, `予定追加：${title}`, text, "/schedule").catch(
        () => ({ sent: false }),
      );
      ok = result.sent;
    }
    if (ok) sent += 1;
    else failed += 1;
  }
  return { sent, failed };
}
