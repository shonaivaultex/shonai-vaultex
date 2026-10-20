"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import ScheduleAttendance from "./ScheduleAttendance";
import type { ScheduleItem } from "./SchedulePanel";
import { lineOfficialUrl } from "./site";

type Reception = "受付中" | "満員" | "締切" | "確認できません";

function PracticeRow({ item, reception, onSaved }: { item: ScheduleItem; reception?: Reception; onSaved: (status: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const date = new Date(item.starts_at).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", month: "long", day: "numeric", weekday: "short" });
  const time = (value: string) => new Date(value).toLocaleTimeString("ja-JP", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" });
  return <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#141414]">
    <button type="button" aria-expanded={expanded} aria-controls={`practice-${item.id}`} onClick={() => setExpanded(!expanded)} className="w-full p-5 text-left focus-visible:outline-2 focus-visible:outline-orange-400">
      <span className="flex flex-wrap items-center justify-between gap-2"><span className="text-sm font-bold text-orange-300">{date} ・ {item.all_day ? "終日" : `${time(item.starts_at)}${item.ends_at ? `〜${time(item.ends_at)}` : ""}`}</span><span className={`rounded-full px-3 py-1 text-xs ${reception === "受付中" ? "bg-emerald-400/15 text-emerald-300" : "bg-white/10 text-white/65"}`}>{reception || "受付状況を確認中…"}</span></span>
      <strong className="mt-2 block text-lg">{item.title}</strong>
      <span className="mt-2 block break-words text-sm text-white/65">{item.location || "場所未登録"} ・ {item.audience === "all" ? "全クラス対象" : item.program_class || "対象確認中"}</span>
      <span className="mt-3 block text-sm text-orange-300">{expanded ? "詳細を閉じる −" : "詳細・申込みを開く ＋"}</span>
    </button>
    <div id={`practice-${item.id}`} hidden={!expanded}>{expanded && <PracticeCard item={item} onSaved={onSaved} />}</div>
  </div>;
}

function PracticeCard({ item, booked = false, onSaved }: { item: ScheduleItem; booked?: boolean; onSaved: (status: string) => void }) {
  const date = new Date(item.starts_at);
  const time = (value: string) => new Date(value).toLocaleTimeString("ja-JP", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" });
  return <article className={`rounded-2xl border p-5 sm:p-6 ${booked ? "border-emerald-400/35 bg-emerald-400/[.05]" : "border-white/15 bg-[#141414]"}`}>
    {booked && <p className="mb-3 inline-block rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-bold text-emerald-300">申込み済み・参加確定</p>}
    <p className="font-bold text-orange-300">{date.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", month: "long", day: "numeric", weekday: "short" })} ・ {item.all_day ? "終日" : `${time(item.starts_at)}${item.ends_at ? `〜${time(item.ends_at)}` : ""}`}</p>
    <h3 className="mt-2 text-lg font-black">{item.title}</h3>
    <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
      <div><dt className="text-white/50">場所</dt><dd className="mt-1 break-words">{item.location || "未登録・LINEでご確認ください"}</dd></div>
      <div><dt className="text-white/50">対象</dt><dd className="mt-1">{item.audience === "all" ? "全クラス" : item.program_class || "LINEでご確認ください"}</dd></div>
    </dl>
    <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4">
      <h4 className="text-sm font-bold">練習内容・当日の案内</h4>
      <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-white/75">{item.details || "当日の詳しい案内はまだ登録されていません。"}</p>
      <p className="mt-3 text-xs leading-6 text-white/55">担当コーチ・集合場所・持ち物が案内にない場合は、参加前にLINEでご確認ください。</p>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      {item.location && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-4 py-3 text-sm">場所を地図で確認 ↗</a>}
      <a href={lineOfficialUrl} className="rounded-xl border border-emerald-400/30 px-4 py-3 text-sm text-emerald-300">この練習についてLINEで相談</a>
    </div>
    {booked && <p className="mt-4 text-xs leading-6 text-white/60">相談時は練習の日付・名前をお知らせください。行けなくなった場合は、下の申込み欄からキャンセルできます。</p>}
    <ScheduleAttendance scheduleId={item.id} scheduleType={item.schedule_type} onSaved={onSaved} compact />
  </article>;
}

export default function ParticipationHome({ name, items, attendingIds }: { name: string; items: ScheduleItem[]; attendingIds: number[] }) {
  const [changes, setChanges] = useState<Record<number, boolean>>({});
  const [showAll, setShowAll] = useState(false);
  const [notice, setNotice] = useState("");
  const [receptions, setReceptions] = useState<Record<number, Reception>>({});
  const [refresh, setRefresh] = useState(0);
  const scheduleIds = items.map((item) => item.id).join(",");
  useEffect(() => {
    let active = true;
    const supabase = createClient();
    const load = async () => {
      const ids = scheduleIds.split(",").filter(Boolean).map(Number);
      for (let offset = 0; offset < ids.length && active; offset += 4) {
        const results = await Promise.all(ids.slice(offset, offset + 4).map(async (id): Promise<[number, Reception]> => {
          try {
            const { data, error } = await supabase.rpc("practice_availability", { p_schedule_id: id });
            if (error || !data || typeof data.closed !== "boolean") return [id, "確認できません"];
            return [id, data.closed || Date.parse(data.deadline) <= Date.now() ? "締切" : data.capacity != null && data.count >= data.capacity ? "満員" : "受付中"];
          } catch { return [id, "確認できません"]; }
        }));
        if (active) setReceptions((current) => ({ ...current, ...Object.fromEntries(results) }));
      }
    };
    void load();
    const onVisible = () => { if (document.visibilityState === "visible") setRefresh((value) => value + 1); };
    document.addEventListener("visibilitychange", onVisible);
    const timer = window.setInterval(onVisible, 60000);
    return () => { active = false; window.clearInterval(timer); document.removeEventListener("visibilitychange", onVisible); };
  }, [scheduleIds, refresh]);
  const isAttending = (id: number) => changes[id] ?? attendingIds.includes(id);
  const booked = items.filter((item) => isAttending(item.id));
  const available = items.filter((item) => !isAttending(item.id));
  const accepting = available.filter((item) => receptions[item.id] === "受付中");
  const unknown = available.filter((item) => !receptions[item.id] || receptions[item.id] === "確認できません");
  const ended = available.filter((item) => ["満員", "締切"].includes(receptions[item.id]));
  const listed = [...accepting, ...unknown];
  const save = (id: number, status: string) => {
    setChanges((current) => ({ ...current, [id]: status === "attending" }));
    setRefresh((value) => value + 1);
    setNotice(status === "attending" ? "参加が確定しました。「次に参加する練習」に追加しました。" : "申込みをキャンセルしました。");
  };
  return <main className="mx-auto min-h-screen max-w-3xl px-5 pb-28 pt-28 text-white">
    <header className="flex items-center justify-between gap-4"><div><p className="text-sm text-white/55">{name}さん</p><h1 className="mt-2 text-3xl font-black">次の練習へ。</h1></div><Link href="/mypage/menu" className="rounded-xl border border-white/15 px-4 py-3 text-sm">設定・その他</Link></header>
    <p className="mt-3 text-sm leading-6 text-white/60">{booked.length ? "次の練習の場所・案内を確認して、当日に備えましょう。" : "日時と内容を確認して、参加したい練習に申し込みましょう。"} 毎日の入力は必要ありません。</p>
    <p role="status" className="mt-3 text-sm text-emerald-300">{notice}</p>
    <nav aria-label="ホーム内の移動" className="mt-6 flex gap-3 text-sm"><a className="rounded-full border border-white/20 px-4 py-3" href="#booked">申込み済み</a><a className="rounded-full bg-orange-500 px-4 py-3 font-bold text-black" href="#join">練習を探す</a></nav>
    {booked.length > 0 && <section id="booked" className="mt-8 scroll-mt-24"><h2 className="mb-4 text-xl font-black">次に参加する練習</h2>
      <PracticeCard item={booked[0]} booked onSaved={(status) => save(booked[0].id, status)} />
      {booked.length > 1 && <details className="mt-4 rounded-xl border border-white/15 p-4"><summary className="min-h-11 cursor-pointer py-2 text-sm">その後の申込み済みの練習（{booked.length - 1}件）</summary><div className="mt-3 space-y-4">{booked.slice(1).map((item) => <PracticeCard key={item.id} item={item} booked onSaved={(status) => save(item.id, status)} />)}</div></details>}
    </section>}
    <section id="join" className="mt-10 scroll-mt-24"><h2 className="text-xl font-black">参加できる練習一覧</h2><p className="mb-4 mt-2 text-sm text-white/55">受付中の練習を先に表示します。気になる練習を開いて、内容を確認・申込みできます。</p>
      <div className="space-y-3">{(showAll ? listed : listed.slice(0, 3)).map((item) => <PracticeRow key={item.id} item={item} reception={receptions[item.id]} onSaved={(status) => save(item.id, status)} />)}</div>
      {!listed.length ? <p className="rounded-2xl border border-white/15 p-6 text-white/60">現在、受付中の練習はありません。</p> : null}
      {listed.length > 3 ? <button className="mt-4 min-h-11 w-full rounded-xl border border-white/20 p-3 text-sm" onClick={() => setShowAll(!showAll)}>{showAll ? "3件に戻す" : `一覧をすべて見る（${listed.length}件）`}</button> : null}
      {unknown.some((item) => receptions[item.id] === "確認できません") && <button type="button" onClick={() => setRefresh((value) => value + 1)} className="mt-3 min-h-11 text-sm underline">受付状況を再確認</button>}
      {ended.length > 0 && <details className="mt-5 rounded-xl border border-white/10 p-4"><summary className="min-h-11 cursor-pointer py-2 text-sm text-white/65">満員・締切の練習（{ended.length}件）</summary><div className="mt-3 space-y-3">{ended.map((item) => <PracticeRow key={item.id} item={item} reception={receptions[item.id]} onSaved={(status) => save(item.id, status)} />)}</div></details>}
    </section>
    {!booked.length && <p id="booked" className="mt-5 scroll-mt-24 text-sm text-white/55">申込み済みの練習はありません。申込みが完了すると、次の練習が一番上に表示されます。</p>}
    <a href={lineOfficialUrl} className="mt-8 block rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5"><strong className="text-emerald-300">初参加・体調・練習内容の相談 →</strong><p className="mt-2 text-sm leading-6 text-white/65">「自分も参加できる？」「集合場所が分からない」など、気になることは公式LINEへ。相談だけでは参加予約になりません。</p></a>
    <details className="mt-8 rounded-xl border border-white/15 p-4"><summary className="min-h-11 cursor-pointer py-2 text-sm">動画・記録・その他の予定</summary><div className="mt-3 grid gap-1 text-sm">{[["/mypage/videos", "届いた動画を見る"], ["/mypage/growth-report", "記録・成長を見る"], ["/mypage/schedules", "大会を含むクラブカレンダー"], ["/mypage/personal", "パーソナル予約"], ["/mypage/my-calendar", "個人カレンダー"], ["/mypage/menu", "機能一覧・設定"]].map(([href, label]) => <Link className="rounded-lg py-3 text-white/70 hover:text-white" key={href} href={href}>{label} →</Link>)}</div></details>
  </main>;
}
