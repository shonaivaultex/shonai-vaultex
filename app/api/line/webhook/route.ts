import { createAdminClient } from "@/lib/supabase-admin";
import { decodeAction, encodeAction, registrationCommand, validLineSignature, type RegistrationAction } from "@/lib/line-registration";

export const runtime = "nodejs";
type Event = { type: string; webhookEventId?: string; timestamp: number; replyToken?: string; source: { type: string; userId?: string }; message?: { type: string; text?: string }; postback?: { data: string } };
type Choice = { label: string; action: RegistrationAction };
type Athlete = { id: string; name: string };
type Practice = { id: string; title: string; starts_at: string; location: string | null; attending: boolean; available: boolean };
const appUrl = () => (process.env.NEXT_PUBLIC_APP_URL || "https://shonai-vaultex.vercel.app").replace(/\/$/, "");
const when = (date: string) => new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", weekday: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(date));

async function handle(event: Event, secret: string, token: string) {
  if (event.source?.type !== "user" || !event.source.userId || !event.replyToken) return;
  // Old deliveries must not undo a more recent cancellation/application.
  if (!Number.isFinite(event.timestamp) || Date.now() - event.timestamp > 10 * 60_000) return;
  const lineId = event.source.userId;
  const reply = async (text: string, choices: Choice[] = []) => {
    const response = await fetch("https://api.line.me/v2/bot/message/reply", {
      method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ replyToken: event.replyToken, messages: [{ type: "text", text, ...(choices.length ? { quickReply: { items: choices.slice(0, 13).map(c => ({ type: "action", action: { type: "postback", label: c.label.slice(0, 20), data: encodeAction(c.action, lineId, secret) } })) } } : {}) }] }),
    });
    // An already-used reply token on redelivery is harmless; other failures retry.
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      if (!(response.status === 400 && error.message === "Invalid reply token")) throw new Error("LINE reply failed");
    }
  };
  let action: RegistrationAction | null = null;
  if (event.type === "message" && event.message?.type === "text") {
    const mode = registrationCommand(event.message.text || "");
    if (!mode) return;
    action = { mode, expires: Date.now() + 30 * 60_000 };
  } else if (event.type === "postback" && event.postback?.data.startsWith("practice:")) {
    action = decodeAction(event.postback.data, lineId, secret);
    if (!action) return reply("このボタンの期限が切れています。「参加」または「キャンセル」と送り直してください。");
  }
  if (!action) return;
  const admin = createAdminClient();
  const { data: context, error } = await admin.rpc("line_practice_context", { p_line_id: lineId, p_athlete: action.athlete || null, p_cancel: action.mode === "cancel", p_page: action.page || 0, p_schedule: action.schedule || null });
  if (error) throw new Error("Practice lookup failed");
  if (!context.connected) return reply(`練習会への申込みには、マイページのお試し登録が必要です。\n▼お試し登録はこちら\n${appUrl()}/join\n登録・承認後に、このLINEで申込みできます。お試し登録で入会が確定したり、費用が発生したりすることはありません。\n\n既に登録済みの方は、マイページ設定からLINE連携してください。\n${appUrl()}/mypage/menu?settings=1#settings\n連携後、もう一度「参加」と送ってください。`);
  const athletes = context.athletes as Athlete[];
  if (!athletes.length) return reply("参加申込みできる会員が見つかりません。会員登録または保護者の出欠変更権限をコーチに確認してください。");
  if (!action.athlete) {
    if (athletes.length === 1) action.athlete = athletes[0].id;
    else return reply("どなたの申込みですか？", athletes.slice(0, 12).map(p => ({ label: p.name, action: { mode: action!.mode, athlete: p.id, expires: action!.expires } })));
    // Reload with an explicit athlete to keep all authorization in the database.
    const result = await admin.rpc("line_practice_context", { p_line_id: lineId, p_athlete: action.athlete, p_cancel: action.mode === "cancel", p_page: 0, p_schedule: null });
    if (result.error) throw new Error("Practice lookup failed");
    context.schedules = result.data.schedules;
  }
  const athlete = athletes.find(p => p.id === action!.athlete);
  if (!athlete) return reply("この会員の出欠を変更する権限がありません。");
  const schedules = context.schedules as Practice[];
  if (!action.schedule) {
    if (!schedules.length) return reply(action.mode === "cancel" ? "キャンセルできる申込みはありません。" : "現在、申込みできる練習はありません。新しい予定の公開をお待ちください。");
    const visible = schedules.slice(0, 10);
    const choices: Choice[] = visible.map(s => ({ label: `${visible.indexOf(s)+1}. ${when(s.starts_at)}`.slice(0, 20), action: { mode: action!.mode, athlete: athlete.id, schedule: String(s.id), expires: action!.expires } }));
    if (schedules.length > 10) choices.push({ label: "次の練習を見る", action: { mode: action.mode, athlete: athlete.id, page: (action.page || 0) + 1, expires: action.expires } });
    return reply(`${athlete.name}さん：${action.mode === "join" ? "参加する" : "キャンセルする"}練習を選んでください。\n\n${visible.map((s,i) => `${i+1}. ${when(s.starts_at)} ${s.title}\n場所：${s.location || "後日案内"}`).join("\n\n")}`, choices);
  }
  const schedule = schedules.find(s => String(s.id) === action!.schedule);
  if (!schedule) return reply("この練習は受付終了・対象外、または申込みがありません。「参加」か「キャンセル」と送り直してください。");
  if (!action.confirm) return reply(`${athlete.name}さん\n${schedule.title}\n${when(schedule.starts_at)}\n場所：${schedule.location || "後日案内"}\n\n${action.mode === "join" ? "この練習に申し込みますか？" : "この申込みをキャンセルしますか？"}`, [{ label: action.mode === "join" ? "申込を確定" : "キャンセルを確定", action: { ...action, confirm: true } }]);
  if (!event.webhookEventId) throw new Error("Missing event ID");
  const result = await admin.rpc("line_practice_register", { p_line_id: lineId, p_athlete: athlete.id, p_schedule: action.schedule, p_cancel: action.mode === "cancel", p_event_id: event.webhookEventId });
  if (result.error) throw new Error("Practice registration failed");
  return reply(`${result.data.message}\n${schedule.title}\n${when(schedule.starts_at)}\n\nマイページで確認\n${appUrl()}/mypage/schedules`);
}

export async function POST(request: Request) {
  const secret = process.env.LINE_MESSAGING_CHANNEL_SECRET;
  const token = process.env.LINE_MESSAGING_CHANNEL_ACCESS_TOKEN;
  if (!secret || !token) return Response.json({ error: "Not configured" }, { status: 503 });
  const raw = await request.text();
  if (!validLineSignature(raw, request.headers.get("x-line-signature"), secret)) return Response.json({ error: "Invalid signature" }, { status: 401 });
  let payload: { events: Event[] };
  try { payload = JSON.parse(raw); if (!Array.isArray(payload.events)) throw new Error(); } catch { return Response.json({ error: "Invalid body" }, { status: 400 }); }
  try { for (const event of payload.events) await handle(event, secret, token); }
  catch { console.error("LINE practice webhook failed"); return Response.json({ error: "Retry required" }, { status: 500 }); }
  return Response.json({ ok: true });
}
