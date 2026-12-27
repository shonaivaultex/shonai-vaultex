import { NextResponse } from "next/server";
import { createAdminClient, hasAdminKey } from "@/lib/supabase-admin";
import { eventNamesByKind } from "@/lib/performance-events";
import { schoolGradeOptions } from "@/lib/school-grades";

// Museなど外部の信頼できるクライアントから、選手の大会記録を代理登録する入口。
// Authorization: Bearer <MUSE_INTAKE_API_KEY> が必須（schedule-intakeと共用）。
// 過去記録の一括登録を想定し、選手へのプッシュ通知は送らない。
// 大会名カラムがないため、大会名は awareness_note に「大会：○○」として保存する。

type RecordInput = {
  date?: string;
  category?: string;
  value?: number;
  windSpeed?: number | null;
  wind_speed?: number | null;
  schoolGrade?: string | null;
  school_grade?: string | null;
  meetName?: string | null;
  meet_name?: string | null;
};

type IntakeBody = {
  player_name?: string;
  player_id?: string;
  athleteId?: string;
  records?: RecordInput[];
};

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

async function findPlayer(
  supabase: ReturnType<typeof createAdminClient>,
  playerName: string | null,
  playerId: string | null,
) {
  let query = supabase.from("players").select("user_id,name,member_status");
  if (playerId) query = query.eq("user_id", playerId);
  else if (playerName) query = query.eq("name", playerName);
  else return { player: null, error: "player_required" as const, status: 400 };
  const { data, error } = await query.limit(5);
  if (error) return { player: null, error: "player_lookup_failed" as const, status: 500, detail: error.message };
  if (!data || data.length === 0) return { player: null, error: "player_not_found" as const, status: 404 };
  if (data.length > 1) return { player: null, error: "player_ambiguous" as const, status: 409 };
  return { player: data[0], error: null, status: 200 };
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

  const records = Array.isArray(body.records) ? body.records : [];
  if (records.length === 0 || records.length > 200) {
    return NextResponse.json({ ok: false, error: "records_required_max_200" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const playerName = (body.player_name || "").trim() || null;
  const playerId = (body.player_id || body.athleteId || "").trim() || null;
  const found = await findPlayer(supabase, playerName, playerId);
  if (!found.player) {
    return NextResponse.json(
      { ok: false, error: found.error, detail: "detail" in found ? found.detail : undefined },
      { status: found.status },
    );
  }
  const player = found.player;

  const { data: admins } = await supabase
    .from("user_roles")
    .select("user_id")
    .eq("role", "admin")
    .limit(1);
  const adminId = admins?.[0]?.user_id;
  if (!adminId) {
    return NextResponse.json({ ok: false, error: "admin_user_not_found" }, { status: 503 });
  }

  const allowedCategories = new Set(eventNamesByKind("athletics"));
  const allowedGrades = new Set<string>(schoolGradeOptions);
  const errors: { index: number; error: string }[] = [];
  type Clean = {
    date: string;
    category: string;
    value: number;
    windSpeed: number | null;
    schoolGrade: string | null;
    meetName: string | null;
  };
  const clean: Clean[] = [];
  const seen = new Set<string>();

  records.forEach((record, index) => {
    const date = typeof record.date === "string" ? record.date : "";
    const category = typeof record.category === "string" ? record.category.trim() : "";
    const value = Number(record.value);
    const rawWind = record.windSpeed ?? record.wind_speed ?? null;
    const windSpeed = rawWind === null ? null : Number(rawWind);
    const schoolGrade = (record.schoolGrade ?? record.school_grade ?? null) || null;
    const meetName = ((record.meetName ?? record.meet_name ?? "") || "").trim().slice(0, 100) || null;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(`${date}T00:00:00Z`).getTime())) {
      errors.push({ index, error: "invalid_date" });
      return;
    }
    if (!allowedCategories.has(category)) {
      errors.push({ index, error: "invalid_category" });
      return;
    }
    if (!Number.isFinite(value) || value <= 0 || value >= 100000) {
      errors.push({ index, error: "invalid_value" });
      return;
    }
    if (windSpeed !== null && (!Number.isFinite(windSpeed) || windSpeed < -20 || windSpeed > 20)) {
      errors.push({ index, error: "invalid_wind_speed" });
      return;
    }
    if (schoolGrade !== null && !allowedGrades.has(schoolGrade)) {
      errors.push({ index, error: "invalid_school_grade" });
      return;
    }
    const identity = `${category}|${date}|${value}`;
    if (seen.has(identity)) {
      errors.push({ index, error: "duplicate_in_payload" });
      return;
    }
    seen.add(identity);
    clean.push({ date, category, value, windSpeed, schoolGrade, meetName });
  });

  const { data: existing, error: existingError } = await supabase
    .from("performance_records")
    .select("id,category,value,date,wind_speed,school_grade,school_grade_source,awareness_note")
    .eq("user_id", player.user_id)
    .eq("record_kind", "athletics");
  if (existingError) {
    return NextResponse.json(
      { ok: false, error: "existing_read_failed", detail: existingError.message },
      { status: 500 },
    );
  }
  const existingByIdentity = new Map(
    (existing ?? []).map((item) => [`${item.category}|${item.date}|${Number(item.value)}`, item]),
  );

  const toInsert = clean.filter(
    (record) => !existingByIdentity.has(`${record.category}|${record.date}|${record.value}`),
  );
  const toMerge = clean.flatMap((record) => {
    const foundRecord = existingByIdentity.get(`${record.category}|${record.date}|${record.value}`);
    return foundRecord ? [{ record, foundRecord }] : [];
  });

  let inserted = 0;
  if (toInsert.length) {
    const rows = toInsert.map((record) => ({
      user_id: player.user_id,
      category: record.category,
      value: record.value,
      date: record.date,
      record_kind: "athletics",
      wind_speed: record.windSpeed,
      school_grade: record.schoolGrade,
      school_grade_source: record.schoolGrade ? "公式記録" : null,
      awareness_note: record.meetName ? `大会：${record.meetName}`.slice(0, 200) : null,
      awareness_category: null,
      awareness_categories: null,
      entry_source: "coach",
      entered_by: adminId,
    }));
    const { data, error } = await supabase.from("performance_records").insert(rows).select("id");
    if (error) {
      return NextResponse.json(
        { ok: false, error: "insert_failed", detail: error.message, inserted: 0, merged: 0, failed: records.length },
        { status: 500 },
      );
    }
    inserted = data?.length ?? 0;
  }

  let merged = 0;
  for (const { record, foundRecord } of toMerge) {
    const patch: Record<string, unknown> = {};
    if (foundRecord.wind_speed === null && record.windSpeed !== null) patch.wind_speed = record.windSpeed;
    if (!foundRecord.school_grade && record.schoolGrade) {
      patch.school_grade = record.schoolGrade;
      patch.school_grade_source = "公式記録";
    }
    if (!foundRecord.awareness_note && record.meetName) {
      patch.awareness_note = `大会：${record.meetName}`.slice(0, 200);
    }
    if (Object.keys(patch).length) {
      const { error } = await supabase.from("performance_records").update(patch).eq("id", foundRecord.id);
      if (error) {
        errors.push({ index: -1, error: `merge_failed:${record.date}:${record.category}:${error.message}` });
        continue;
      }
    }
    merged += 1;
  }

  return NextResponse.json({
    ok: errors.length === 0,
    player_name: player.name,
    inserted,
    merged,
    failed: errors.length,
    errors,
  });
}

// 登録済み大会記録を読む入口（確認用）。
// GET ?player_name=工藤空愛 または ?player_id=<uuid>
export async function GET(request: Request) {
  const authError = checkAuth(request);
  if (authError) return authError;

  const url = new URL(request.url);
  const playerName = (url.searchParams.get("player_name") || "").trim() || null;
  const playerId = (url.searchParams.get("player_id") || "").trim() || null;
  const supabase = createAdminClient();
  const found = await findPlayer(supabase, playerName, playerId);
  if (!found.player) {
    return NextResponse.json({ ok: false, error: found.error }, { status: found.status });
  }

  const { data, error } = await supabase
    .from("performance_records")
    .select("id,category,value,date,wind_speed,school_grade,school_grade_source,awareness_note,entry_source")
    .eq("user_id", found.player.user_id)
    .eq("record_kind", "athletics")
    .order("date", { ascending: true })
    .limit(500);
  if (error) {
    return NextResponse.json({ ok: false, error: "records_read_failed", detail: error.message }, { status: 500 });
  }
  return NextResponse.json({
    ok: true,
    player_name: found.player.name,
    count: data?.length ?? 0,
    records: data ?? [],
  });
}
