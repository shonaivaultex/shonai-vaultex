"use client";

import { FormEvent, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LockKeyhole, Mail, MessageCircle } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isPasswordSetup, setIsPasswordSetup] = useState(false);
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [lineError, setLineError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const authType = hash.get("type");
    const lineResult = params.get("line");
    const lineMessages: Record<string, string> = {
      not_connected: "このLINEはまだ会員アカウントに連携されていません。申請中の方は承認をお待ちください。既存会員はメールでログインして、マイページからLINEを連携してください。",
      already_connected: "このLINEは別のアカウントに連携済みのため、連携できませんでした。心当たりがない場合は公式LINEでご相談ください。",
      line_only: "このアカウントはLINEで登録済みのため、改めて連携する必要はありません。LINEでログインしてください。",
      invalid_state: "LINE認証の途中でブラウザが切り替わったか、時間が空いたため完了できませんでした。同じブラウザで、最初からもう一度お試しください。",
      cancelled: "LINEの許可画面でキャンセルされたため、完了しませんでした。もう一度お試しください。",
      login_required: "ログインの有効期限が切れたため、LINE連携を完了できませんでした。メールでログインし直してから、もう一度お試しください。",
      not_configured: "LINE連携は現在利用できません。管理者にお問い合わせください。",
      failed: "LINEとの通信でエラーが発生し、完了できませんでした。時間をおいてもう一度お試しください。繰り返す場合は公式LINEでご相談ください。",
    };
    const lineMessage = lineResult ? (lineMessages[lineResult] ?? "LINEログインを完了できませんでした。もう一度お試しください。") : "";
    const lineUpdate = lineMessage ? window.setTimeout(() => setLineError(lineMessage), 0) : undefined;

    if (params.has("code") || authType === "invite" || authType === "recovery") {
      const update = window.setTimeout(() => setIsPasswordSetup(true), 0);
      return () => { window.clearTimeout(update); if (lineUpdate) window.clearTimeout(lineUpdate); };
    }
    return () => { if (lineUpdate) window.clearTimeout(lineUpdate); };
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

   const supabase = createClient();

const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMessage("メールアドレスまたはパスワードを確認してください。");
      return;
    }

    const requestedPath = new URLSearchParams(window.location.search).get("next");
    const destination = requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
      ? requestedPath
      : "/mypage";

    window.location.replace(destination);
  }

  async function handlePasswordSetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (password.length < 8) {
      setErrorMessage("パスワードは8文字以上で入力してください。");
      return;
    }

    if (password !== passwordConfirmation) {
      setErrorMessage("確認用パスワードが一致していません。");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      setErrorMessage("リンクの有効期限が切れている可能性があります。新しい案内メールを発行してください。");
      return;
    }

    window.location.replace("/mypage");
  }

  return (
    <main className="relative grid min-h-[calc(100vh-5rem)] place-items-center overflow-hidden px-5 pb-20 pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(249,115,22,0.16),transparent_32%)]" />
      <section className="relative w-full max-w-md border border-white/10 bg-[#101216]/95 p-7 shadow-2xl shadow-black/40 sm:p-10">
        <p className="flex items-center gap-3 text-[11px] font-black tracking-[0.24em] text-orange-400">
          <span className="h-px w-8 bg-orange-500" /> ATHLETE ACCESS
        </p>
        <h1 className="mt-6 text-4xl font-black tracking-[-0.05em]">
          {isPasswordSetup ? <>ACCOUNT<br />SETUP.</> : <>MY PAGE<br />LOGIN.</>}
        </h1>
        <p className="mt-4 text-sm leading-7 text-white/55">
          {isPasswordSetup
            ? "SHONAI VAULTEXのアカウントを有効にします。ログインに使用するパスワードを設定してください。"
            : "選手専用ページにログインして、競技記録や成長の履歴を確認できます。"}
        </p>

        {isPasswordSetup ? (
        <form onSubmit={handlePasswordSetup} className="mt-9 space-y-5">
          <label className="block">
            <span className="mb-2 block text-[11px] font-black tracking-[0.16em] text-white/55">NEW PASSWORD</span>
            <span className="flex items-center gap-3 border border-white/15 bg-black/20 px-4 focus-within:border-orange-500">
              <LockKeyhole aria-hidden="true" size={18} className="text-orange-400" />
              <input className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-white/25" type="password" autoComplete="new-password" placeholder="8文字以上のパスワード" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
            </span>
          </label>
          <label className="block">
            <span className="mb-2 block text-[11px] font-black tracking-[0.16em] text-white/55">CONFIRM PASSWORD</span>
            <span className="flex items-center gap-3 border border-white/15 bg-black/20 px-4 focus-within:border-orange-500">
              <LockKeyhole aria-hidden="true" size={18} className="text-orange-400" />
              <input className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-white/25" type="password" autoComplete="new-password" placeholder="もう一度入力" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} required minLength={8} />
            </span>
          </label>
          {errorMessage && <p role="alert" className="border-l-2 border-orange-500 bg-orange-500/10 px-4 py-3 text-sm text-orange-200">{errorMessage}</p>}

          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 bg-orange-500 px-5 py-4 text-xs font-black tracking-[0.16em] text-white transition hover:bg-orange-400 disabled:cursor-wait disabled:opacity-60">
            {loading ? "SETTING..." : "パスワードを設定してMY PAGEへ"}
            {!loading && <ArrowRight aria-hidden="true" size={16} />}
          </button>
        </form>
        ) : (
        <>
        <a href="/api/line/connect?mode=login&next=/mypage" className="mt-9 flex w-full items-center justify-center gap-2 bg-[#06c755] px-5 py-4 text-sm font-black text-white transition hover:bg-[#05b64d]"><MessageCircle size={19}/>LINEでログイン</a>
        <a href="/join" className="mt-3 block rounded-xl border border-green-500 px-3 py-3 text-center font-bold text-green-400">初めての方｜LINEで新規会員登録</a>
        <p className="mt-2 text-xs text-white/65">すでに会員の方は再登録不要です。LINE未連携の方はメールでログイン後、設定から連携してください。</p>
        {lineError && <p role="alert" className="mt-3 border-l-2 border-orange-500 bg-orange-500/10 px-4 py-3 text-sm text-orange-200">{lineError}</p>}
        <div className="my-6 flex items-center gap-3 text-[11px] text-white/30"><span className="h-px flex-1 bg-white/10"/>またはメールアドレス<span className="h-px flex-1 bg-white/10"/></div>
        <form onSubmit={handleLogin} className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-[11px] font-black tracking-[0.16em] text-white/55">EMAIL</span>
            <span className="flex items-center gap-3 border border-white/15 bg-black/20 px-4 focus-within:border-orange-500">
              <Mail aria-hidden="true" size={18} className="text-orange-400" />
              <input className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-white/25" type="email" autoComplete="email" placeholder="メールアドレス" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </span>
          </label>
          <label className="block">
            <span className="mb-2 block text-[11px] font-black tracking-[0.16em] text-white/55">PASSWORD</span>
            <span className="flex items-center gap-3 border border-white/15 bg-black/20 px-4 focus-within:border-orange-500">
              <LockKeyhole aria-hidden="true" size={18} className="text-orange-400" />
              <input className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-white/25" type="password" autoComplete="current-password" placeholder="パスワード" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </span>
          </label>

          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="inline-flex min-h-11 items-center px-1 text-sm font-bold text-orange-400 transition hover:text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              パスワードを忘れた方はこちら
            </Link>
          </div>

          {errorMessage && <p role="alert" className="border-l-2 border-orange-500 bg-orange-500/10 px-4 py-3 text-sm text-orange-200">{errorMessage}</p>}

          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 bg-orange-500 px-5 py-4 text-xs font-black tracking-[0.16em] text-white transition hover:bg-orange-400 disabled:cursor-wait disabled:opacity-60">
            {loading ? "LOGIN..." : "LOGIN TO MY PAGE"}
            {!loading && <ArrowRight aria-hidden="true" size={16} />}
          </button>
        </form>
        </>
        )}

        {!isPasswordSetup && (
        <div className="mt-7 border-t border-white/10 pt-6 text-center">
          <p className="text-sm leading-7 text-white/50">会員アカウントは、クラブ入会後にお送りする<br />招待メールから登録できます。</p>
        </div>
        )}

        <Link href="/" className="mt-7 inline-flex items-center gap-2 text-xs font-bold tracking-wide text-white/45 transition hover:text-white">
          <ArrowLeft aria-hidden="true" size={15} /> ホームへ戻る
        </Link>
      </section>
    </main>
  );
}
