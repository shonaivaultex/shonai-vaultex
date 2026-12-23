import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import { lineOfficialUrl } from "../components/site";

export const metadata: Metadata = {
  title: "選手紹介",
  description: "SHONAI VAULTEXの選手紹介ページです。",
  robots: { index: false, follow: false },
};

export default async function PlayersPage() {
  const supabase = await createClient();

  const { data: players } = await supabase
    .from("players")
    .select("*")
    .eq("member_status", "active");

  const hasPlayers = Boolean(players && players.length > 0);

  return (
    <main className="bg-[#0a1220] text-white">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <p className="text-xs font-black tracking-[0.24em] text-[#f26d21]">
          ATHLETES
        </p>
        <h1 className="mt-4 text-3xl font-black tracking-wide sm:text-4xl">
          選手紹介
        </h1>

        {hasPlayers ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {players!.map((player) => (
              <Link
                key={player.id}
                href={`/players/${player.id}`}
                className="block rounded-2xl border border-white/10 bg-[#0d1b2a] px-6 py-6 transition-colors hover:border-[#f26d21]/60"
              >
                <p className="text-lg font-black">
                  {player.name ?? "選手"}
                </p>
                {player.grade ? (
                  <p className="mt-2 text-sm text-white/60">
                    {player.grade}
                  </p>
                ) : null}
                {player.event ? (
                  <p className="mt-1 text-sm text-white/60">
                    種目：{player.event}
                  </p>
                ) : null}
                {player.personal_best ? (
                  <p className="mt-1 text-sm text-white/60">
                    PB：{player.personal_best}
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0d1b2a] px-6 py-12 text-center sm:px-10">
            <span className="inline-block rounded-full bg-[rgba(107,170,79,0.16)] px-4 py-1.5 text-xs font-black tracking-[0.12em] text-[#8fc97a]">
              2027年度 トライアル活動
            </span>
            <h2 className="mt-6 text-xl font-black leading-9 sm:text-2xl">
              選手紹介は、活動の本格化に合わせて
              <br className="hidden sm:block" />
              公開していきます。
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-white/65">
              SHONAI VAULTEXは2027年度にトライアル活動を開催予定です。土日中心・事前申込制で、月会費無料（施設利用料などの実費は別途）です。まずは参加・体験のご相談からどうぞ。
            </p>
            <a
              href={lineOfficialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-[#f26d21] px-7 py-3 text-sm font-black tracking-wide text-white transition-opacity hover:opacity-85"
            >
              参加・体験を相談する
            </a>
          </div>
        )}

        <Link
          href="/"
          className="mt-10 inline-block text-xs font-bold tracking-[0.12em] text-white/65 transition-colors hover:text-[#f26d21]"
        >
          ← トップへ戻る
        </Link>
      </div>
    </main>
  );
}
