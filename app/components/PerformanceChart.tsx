"use client";

import { useId, useMemo, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

type RecordData = { date: string; value: number; wind_speed?: number | string | null };
const DAY = 86_400_000;
const formatDate = (timestamp: number, yearOnly = false) => new Date(timestamp).toLocaleDateString("ja-JP", {
  timeZone: "UTC", year: "numeric", ...(yearOnly ? {} : { month: "numeric" as const, day: "numeric" as const }),
});

export default function PerformanceChart({ records, unit }: { records: RecordData[]; unit?: string }) {
  const lowerIsBetter = unit === "秒" || unit === "分";
  const id = useId();
  const [period, setPeriod] = useState("recent");
  const data = useMemo(() => records
    .map((record) => ({ ...record, timestamp: Date.parse(`${record.date}T00:00:00Z`) }))
    .filter((record) => Number.isFinite(record.value) && Number.isFinite(record.timestamp))
    .sort((a, b) => a.timestamp - b.timestamp), [records]);
  const years = [...new Set(data.map((record) => record.date.slice(0, 4)))].reverse();
  const latest = data.at(-1)?.timestamp ?? 0;
  const selectedPeriod = period.startsWith("year:") && !years.includes(period.slice(5)) ? "recent" : period;
  const visible = selectedPeriod === "recent" ? data.slice(-30)
    : selectedPeriod === "year" ? data.filter((record) => record.timestamp >= latest - 365 * DAY)
    : selectedPeriod.startsWith("year:") ? data.filter((record) => record.date.startsWith(selectedPeriod.slice(5)))
    : data;
  const values = visible.map((record) => record.value);
  const minimum = values.length ? Math.min(...values) : 0;
  const maximum = values.length ? Math.max(...values) : 1;
  const padding = Math.max((maximum - minimum) * 0.15, Math.abs(maximum) * 0.005, 0.05);
  const start = visible[0]?.timestamp ?? 0;
  const end = visible.at(-1)?.timestamp ?? start;
  const longPeriod = end - start > 2 * 365 * DAY;
  const domain: [number, number] = start === end ? [start - DAY, end + DAY] : [start, end];

  return (
    <section className="min-w-0 rounded-2xl bg-[#111] p-3 sm:p-4" aria-label="記録の推移">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold text-white/80">記録の推移</span>
        <label htmlFor={id} className="flex items-center gap-2 text-xs text-white/60">
          表示期間
          <select id={id} value={selectedPeriod} onChange={(event) => setPeriod(event.target.value)}
            className="min-h-11 rounded-lg border border-white/20 bg-[#191919] px-3 text-sm text-white focus-visible:outline-2 focus-visible:outline-orange-500">
            <option value="recent">直近30件</option>
            <option value="year">最新記録から1年間</option>
            <option value="all">全期間</option>
            {years.map((year) => <option key={year} value={`year:${year}`}>{year}年</option>)}
          </select>
        </label>
      </div>
      {visible.length === 0 ? <p className="py-16 text-center text-sm text-white/50">表示できる記録がありません</p> : <>
        <p className="mb-2 text-xs text-white/50" aria-live="polite">
          {formatDate(start)}〜{formatDate(end)} · {visible.length}件 / 全{data.length}件
        </p>
        <div className="h-[220px] w-full sm:h-[260px]">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <LineChart data={visible} margin={{ top: 12, right: 18, bottom: 4, left: 0 }} accessibilityLayer>
              <CartesianGrid stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="timestamp" type="number" scale="time" domain={domain}
                tickFormatter={(value: number) => longPeriod ? formatDate(value, true) : new Date(value).toLocaleDateString("ja-JP", { timeZone: "UTC", month: "numeric", day: "numeric" })}
                stroke="#888" tick={{ fontSize: 11 }} tickCount={4} minTickGap={36} tickLine={false} />
              <YAxis stroke="#888" domain={[Math.max(0, minimum - padding), maximum + padding]} reversed={lowerIsBetter}
                tickFormatter={(value: number) => value.toLocaleString("ja-JP", { maximumFractionDigits: 2 })}
                tick={{ fontSize: 11 }} tickCount={4} width={42} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ stroke: "rgba(255,122,0,0.35)", strokeDasharray: "4 4" }}
                contentStyle={{ border: "1px solid #ff7a00", borderRadius: 10, background: "#111", padding: "8px 11px" }}
                labelStyle={{ color: "#bbb", fontSize: 12 }} itemStyle={{ color: "#ff7a00", fontSize: 14 }}
                labelFormatter={(label) => formatDate(Number(label))}
                formatter={(value, _name, item) => [`${value}${unit ?? ""}${Number(item.payload?.wind_speed) > 2 ? "（追い風参考）" : ""}`, "記録"]} />
              <Line type="linear" dataKey="value" stroke="#ff7a00" strokeWidth={2}
                dot={visible.length <= 30 ? { r: 3, fill: "#ff7a00", strokeWidth: 0 } : false}
                activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-[11px] text-white/40">上に行くほど良い記録です{lowerIsBetter ? "（タイムは短いほど上）" : ""}。グラフに触れると日付と記録を確認できます。</p>
      </>}
    </section>
  );
}
