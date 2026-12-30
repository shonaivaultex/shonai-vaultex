import { NextResponse } from "next/server";
import { createAdminClient, hasAdminKey } from "@/lib/supabase-admin";

// Museなど外部の信頼できるクライアントから、お知らせ単体を投稿する入口。
// Authorization: Bearer <MUSE_INTAKE_API_KEY> が必須（schedule-intakeと共用）。
// announcements に1件作成するだけ。LINE通知・プッシュ通知は送らない。
// is_public=true のときだけ一般向けHOMEにも掲載される（既定は会員向けのみ）。

type IntakeBody = {
  title?: string;
  body?: string;
  audience?: string;
  program_class?: string | null;
  priority?: string;
  is_public?: boolean;
};

const PROGRAM_CLASSES = ["ジュニア", "ユース", "エリート", "マスターズ"];

function unauthorized() {
  return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
}

function checkAuth(request: Request): NextResponse | null {
  const expected = process.env.MUSE_INTAKE_API_KEY;
  if (!expected) {
    return NextResponse.json({ ok: false, error: "intake_not_configured" }, { status: 503 });
  }
  const auth = request.headers.get("authorization") || "";
  if (auth !== `Bearer ${expected}`) return unauthorized();
  if (!hasAdminKey()) {
    return NextResponse.json({ ok: false, error: "admin_key_missing" }, { status: 503 });
  }
  return null;
}

export async function POST(request: Request) {
  const authError = checkAuth(request);
  if (authError) return authError;

  let body: IntakeBody;
  try {
    body = (await request.json()) as IntakeBody;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const title = (body.title || "").trim();
  const text = (body.body || "").trim();
  if (!title || title.length > 100 || !text || text.length > 2000) {
    return NextResponse.json({ ok: false, error: "title_and_body_required" }, { status: 400 });
  }
  const audience = body.audience === "class" ? "class" : "all";
  const programClass =
    audience === "class" && PROGRAM_CLASSES.includes(body.program_class || "")
      ? (body.program_class as string)
      : null;
  if (audience === "class" && !programClass) {
    return NextResponse.json({ ok: false, error: "program_class_required" }, { status: 400 });
  }
  const priority = body.priority === "important" ? "important" : "normal";
  const isPublic = body.is_public === true;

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

  const { data: announcement, error } = await supabase
    .from("announcements")
    .insert({
      author_id: authorId,
      title,
      body: text,
      audience,
      program_class: programClass,
      priority,
      is_public: isPublic,
    })
    .select("id")
    .single();
  if (error) {
    return NextResponse.json(
      { ok: false, error: "announcement_insert_failed", detail: error.message },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, announcement_id: announcement.id });
}

// 最近のお知らせを読む入口（投稿確認用）。
export async function GET(request: Request) {
  const authError = checkAuth(request);
  if (authError) return authError;

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("announcements")
    .select("id,title,body,audience,program_class,priority,is_public,created_at")
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) {
    return NextResponse.json(
      { ok: false, error: "announcement_read_failed", detail: error.message },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true, announcements: data ?? [] });
}
