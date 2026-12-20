"use client";

import { useEffect, useId, useState } from "react";
import { createClient } from "@/lib/supabase-browser";

type Row = { leaderboard_position: number; display_name: string; best_value: number | string; is_current_user: boolean; total_count: number };

export default function CompactCompetitionRanking({ category, unit, initialGender }: { category: string; unit: string; initialGender: string | null }) {
  const id = useId();
  const [gender, setGender] = useState(initialGender === "female" ? "female" : "male");
  const [mode, setMode] = useState("all");
  const [grade, setGrade] = useState("高3");
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ key: string; rows: Row[]; error: boolean } | null>(null);
  const limit = mode === "grade" ? 5 : 10;
  const key = `${category}:${gender}:${mode}:${grade}:${revision}`;
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const { data, error } = await createClient().rpc("get_compact_grade_ranking", { p_category: category, p_gender: gender, p_grade: mode === "grade" ? grade : null });
        if (active) setResult({ key, rows: (data ?? []) as Row[], error: Boolean(error) });
      } catch { if (active) setResult({ key, rows: [], error: true }); }
    };
    void load();
    return () => { active = false; };
  }, [category, gender, mode, grade, key]);

  const current = result?.key === key ? result : null;
  return <section className="mt-4 rounded-xl border border-white/10 bg-white/[.025] p-3 sm:p-4" aria-label={`${category}ランキング`}>
    <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-bold">ランキング <span className="text-orange-300">TOP {limit}</span></h3>
      <label className="text-xs"><span className="sr-only">男女区分</span><select value={gender} onChange={(event) => setGender(event.target.value)} className="min-h-10 rounded-lg border border-white/15 bg-[#171717] px-2"><option value="male">男子</option><option value="female">女子</option></select></label>
    </div>
    <div className="mt-2 flex gap-2" aria-label="集計方法">{[["all", "累計"], ["grade", "学年別"]].map(([value, label]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)} className={`min-h-10 flex-1 rounded-lg px-3 text-xs font-bold ${mode === value ? "bg-orange-500 text-black" : "bg-white/5 text-white/60"}`}>{label}</button>)}</div>
    {mode === "grade" ? <label htmlFor={id} className="mt-3 flex items-center justify-between gap-2 text-xs text-white/60">記録を出したときの学年<select id={id} value={grade} onChange={(event) => setGrade(event.target.value)} className="min-h-10 rounded-lg border border-white/15 bg-[#171717] px-3">{[...Array.from({ length: 6 }, (_, i) => `小${i + 1}`), ...["中", "高"].flatMap((school) => [1, 2, 3].map((year) => `${school}${year}`)), ...[1, 2, 3, 4].map((year) => `大${year}`)].map((value) => <option key={value} value={value}>{value}</option>)}</select></label> : <p className="mt-3 text-xs text-white/45">全期間の自己ベスト・1人1記録</p>}
    <div aria-live="polite" aria-busy={!current} className="mt-2">
      {!current ? <p className="py-5 text-center text-xs text-white/50">読み込み中…</p> : current.error ? <div className="py-3 text-xs text-rose-300">ランキングを読み込めませんでした。<button type="button" onClick={() => setRevision((value) => value + 1)} className="ml-2 underline">再読み込み</button></div> : current.rows.length ? <ol className="divide-y divide-white/10">{current.rows.map((row, index) => <li key={index} className={`flex min-h-11 items-center gap-3 py-2 text-sm ${row.is_current_user ? "text-orange-300" : "text-white/80"}`}><b className="w-7 shrink-0 text-center tabular-nums">{row.leaderboard_position}</b><span className="min-w-0 flex-1 truncate">{row.display_name}{row.is_current_user ? "（自分）" : ""}</span><strong className="shrink-0 tabular-nums">{Number(row.best_value).toLocaleString("ja-JP", { maximumFractionDigits: 3 })}<small className="ml-1 font-normal">{unit}</small></strong></li>)}</ol> : <p className="py-5 text-center text-xs text-white/50">{mode === "grade" ? "この学年の記録はまだありません。記録当時の学年を確認できた記録が対象です。" : "この種目の記録はまだありません。"}</p>}
    </div>
    <p className="mt-2 text-[10px] leading-5 text-white/40">追い風参考は対象外。同記録は同順位で最大{limit}人を表示します。名前の公開設定を引き継ぎます。</p>
    {mode === "grade" ? <p className="mt-2 text-xs leading-5 text-white/45">公式結果などで当時の学年を確認できた記録を集計します。学年不明・社会人の記録も累計には含まれます。</p> : null}
  </section>;
}
