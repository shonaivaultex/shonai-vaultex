# LINE practice registration

Commands: 参加 / 参加する / 練習に参加 / 練習に参加する / 参加申込 / 参加申し込み; キャンセル / 参加キャンセル / 申込キャンセル / 不参加.

Flow: linked member → choose child (primary guardian only) → select eligible upcoming practice → confirm → shared schedule_attendance. Other conversation messages are ignored. Existing LINE Manager auto-replies should exclude these exact keywords to avoid double replies.

## Activation

- Apply migrations 20261215000646 and 20261215000746 (applied and tested 2026-12-15).
- Set production LINE_MESSAGING_CHANNEL_SECRET to the Messaging API channel secret, **not** the LINE Login channel secret. Keep existing LINE_MESSAGING_CHANNEL_ACCESS_TOKEN.
- Messaging API webhook URL: https://shonai-vaultex.vercel.app/api/line/webhook
- Verify webhook, enable Use webhook and redelivery.
- Confirm LINE Login and Messaging API channels are in the same provider (user IDs must match).
- Keep chat enabled. Review keyword auto-replies without disabling unrelated consultation replies.
- Real-device acceptance: linked athlete sends 参加, selects a practice, confirms, sees it in mypage; then cancels; unlinked account receives linkage instructions. Do not claim activated until this succeeds.

## Verification completed

- TypeScript and targeted ESLint.
- Node signature/token tests: raw body tamper, cross-user token, expired token, postback size, exact command matching.
- Database rollback-only fixtures: list, join, unauthorized athlete, capacity, deadline, cancel, replay after cancel, primary/read-only/revoked guardian, class restriction.
- Public/authenticated cannot invoke service RPCs or alter LINE account identity. Existing notification preference and timestamp updates remain allowed.
- No test attendance, LINE connection, or schedule fixtures persisted.

LINE events older than ten minutes are ignored to prevent delayed replay changes. Signed buttons expire after thirty minutes. A private event receipt prevents duplicate mutations. A schedule lock serializes capacity checks. New RPCs require service-role execution; the HTTP route verifies the Messaging API signature before accessing them.
