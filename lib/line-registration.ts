import { createHmac, timingSafeEqual } from "node:crypto";

export type RegistrationAction = { mode: "join" | "cancel"; athlete?: string; schedule?: string; confirm?: boolean; page?: number; expires: number };
export function validLineSignature(body: string, signature: string | null, secret: string) {
  if (!signature) return false;
  const expected = createHmac("sha256", secret).update(body).digest();
  const actual = Buffer.from(signature, "base64");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export function encodeAction(action: RegistrationAction, lineUserId: string, secret: string) {
  const payload = Buffer.from(JSON.stringify(action)).toString("base64url");
  const mac = createHmac("sha256", secret).update(`${lineUserId}:${payload}`).digest("base64url");
  return `practice:${payload}.${mac}`;
}
export function decodeAction(data: string, lineUserId: string, secret: string, now = Date.now()): RegistrationAction | null {
  try {
    if (!data.startsWith("practice:")) return null;
    const [payload, mac, extra] = data.slice(9).split(".");
    if (!payload || !mac || extra) return null;
    const expected = createHmac("sha256", secret).update(`${lineUserId}:${payload}`).digest();
    const actual = Buffer.from(mac, "base64url");
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
    const a = JSON.parse(Buffer.from(payload, "base64url").toString()) as RegistrationAction;
    if (!["join", "cancel"].includes(a.mode) || !Number.isFinite(a.expires) || a.expires < now || a.expires > now + 8 * 24 * 60 * 60_000) return null;
    if (a.athlete && !/^[0-9a-f-]{36}$/i.test(a.athlete)) return null;
    if (a.schedule && !/^\d+$/.test(a.schedule)) return null;
    if (a.page !== undefined && (!Number.isInteger(a.page) || a.page < 0 || a.page > 100)) return null;
    if (a.confirm !== undefined && typeof a.confirm !== "boolean") return null;
    return a;
  } catch { return null; }
}
export function registrationCommand(text: string): "join" | "cancel" | null {
  const value = text.normalize("NFKC").trim();
  if (["参加", "参加する", "練習に参加", "練習に参加する", "参加申込", "参加申し込み", "練習会に参加", "練習会に参加する"].includes(value)) return "join";
  if (["キャンセル", "参加キャンセル", "申込キャンセル", "不参加"].includes(value)) return "cancel";
  return null;
}
