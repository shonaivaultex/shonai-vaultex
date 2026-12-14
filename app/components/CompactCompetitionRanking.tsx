"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase-browser";

type Row = { leaderboard_position: number; display_name: string; best_value: number | string; is_current_user: boolean; total_count: number };

export default function CompactCompetitionRanking({ category, unit, initialGender, birthDate }: { category: string; unit: string; initialGender: string | null; birthDate: string | null }) {
  const id = useId();
  const [gender, setGender] = useState(initialGender === "female" ? "female" : "male");
  const [mode, setMode] = useState("all");
  const [age, setAge] = useState("17");
  const [birthday, setBirthday] = useState(birthDate ?? "");
  const [savedBirthday, setSavedBirthday] = useState(birthDate ?? "");
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ key: string; rows: Row[]; error: boolean } | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const key = `${category}:${gender}:${mode}:${age}:${revision}`;
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const { data, error } = await createClient().rpc("get_compact_competition_ranking", { p_category: category, p_gender: gender, p_age: mode === "age" ? Number(age) : null });
        if (active) setResult({ key, rows: (data ?? []) as Row[], error: Boolean(error) });
      } catch { if (active) setResult({ key, rows: [], error: true }); }
    };
    void load();
    return () => { active = false; };
  }, [category, gender, mode, age, key]);

  async function saveBirthday(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setMessage("");
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("login");
      const { data, error } = await supabase.from("players").update({ birth_date: birthday }).eq("user_id", user.id).select("birth_date").single();
      if (error || !data) throw new Error("save");
      setSavedBirthday(data.birth_date); setRevision((value) => value + 1); setMessage("保存しました。年齢別ランキングに反映されます。");
    } catch { setMessage("保存できませんでした。もう一度お試しください。"); }
    finally { setSaving(false); }
  }
  const current = result?.key === key ? result : null;
  return <section className="mt-4 rounded-xl border border-white/10 bg-white/[.025] p-3 sm:p-4" aria-label={`${category}ランキング`}>
    <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-bold">ランキング <span className="text-orange-300">TOP 5</span></h3>
      <label className="text-xs"><span className="sr-only">男女区分</span><select value={gender} onChange={(event) => setGender(event.target.value)} className="min-h-10 rounded-lg border border-white/15 bg-[#171717] px-2"><option value="male">男子</option><option value="female">女子</option></select></label>
    </div>
    <div className="mt-2 flex gap-2" aria-label="集計方法">{[["all", "累計"], ["age", "年齢別"]].map(([value, label]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)} className={`min-h-10 flex-1 rounded-lg px-3 text-xs font-bold ${mode === value ? "bg-orange-500 text-black" : "bg-white/5 text-white/60"}`}>{label}</button>)}</div>
    {mode === "age" ? <label htmlFor={id} className="mt-3 flex items-center justify-between gap-2 text-xs text-white/60">記録を出したときの満年齢<select id={id} value={age} onChange={(event) => setAge(event.target.value)} className="min-h-10 rounded-lg border border-white/15 bg-[#171717] px-3">{Array.from({ length: 111 }, (_, value) => <option key={value} value={value}>{value}歳</option>)}</select></label> : <p className="mt-3 text-xs text-white/45">全期間の自己ベスト・1人1記録</p>}
    <div aria-live="polite" aria-busy={!current} className="mt-2">
      {!current ? <p className="py-5 text-center text-xs text-white/50">読み込み中…</p> : current.error ? <div className="py-3 text-xs text-rose-300">ランキングを読み込めませんでした。<button type="button" onClick={() => setRevision((value) => value + 1)} className="ml-2 underline">再読み込み</button></div> : current.rows.length ? <ol className="divide-y divide-white/10">{current.rows.map((row, index) => <li key={index} className={`flex min-h-11 items-center gap-3 py-2 text-sm ${row.is_current_user ? "text-orange-300" : "text-white/80"}`}><b className="w-7 shrink-0 text-center tabular-nums">{row.leaderboard_position}</b><span className="min-w-0 flex-1 truncate">{row.display_name}{row.is_current_user ? "（自分）" : ""}</span><strong className="shrink-0 tabular-nums">{Number(row.best_value).toLocaleString("ja-JP", { maximumFractionDigits: 3 })}<small className="ml-1 font-normal">{unit}</small></strong></li>)}</ol> : <p className="py-5 text-center text-xs text-white/50">{mode === "age" ? "この年齢の記録はまだありません。生年月日を登録した選手が対象です。" : "この種目の記録はまだありません。"}</p>}
    </div>
    <p className="mt-2 text-[10px] leading-5 text-white/40">追い風参考は対象外。同記録は同順位で最大5人を表示します。名前の公開設定を引き継ぎます。</p>
    {mode === "age" ? <details className="mt-3 border-t border-white/10 pt-2 text-xs"><summary className="cursor-pointer py-2 text-orange-300">{savedBirthday ? "自分の生年月日を確認・変更" : "自分の生年月日を登録"}</summary><form onSubmit={saveBirthday} className="mt-2 space-y-2"><p className="text-white/50">生年月日はランキングに表示されません。未登録の場合も累計ランキングには参加できます。</p><label className="flex flex-wrap items-center gap-2">生年月日<input aria-label="生年月日" type="date" required min="1900-01-01" max={new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" })} value={birthday} onChange={(event) => setBirthday(event.target.value)} className="min-h-10 rounded-lg border border-white/20 bg-[#171717] px-2"/></label><button disabled={saving} className="min-h-10 rounded-lg bg-orange-500 px-4 font-bold text-black disabled:opacity-50">{saving ? "保存中…" : "保存する"}</button><p role="status">{message}</p></form></details> : null}
  </section>;
}
