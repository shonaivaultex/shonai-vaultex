import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { validLineSignature, encodeAction, decodeAction, registrationCommand } from "./line-registration.ts";
const secret = "test-only-secret";
test("webhook verifies exact raw body and rejects tampering", () => {
  const body = '{"events":[]}';
  const sig = createHmac("sha256", secret).update(body).digest("base64");
  assert.equal(validLineSignature(body, sig, secret), true);
  assert.equal(validLineSignature(body + " ", sig, secret), false);
  assert.equal(validLineSignature(body, null, secret), false);
  assert.equal(validLineSignature(body, "x", secret), false);
});
test("confirmation is bound to LINE user, action and expiry", () => {
  const a = { mode: "join" as const, athlete: "00000000-0000-0000-0000-000000000001", schedule: "123", confirm: true, expires: 10000 };
  const data = encodeAction(a, "user1", secret);
  assert.deepEqual(decodeAction(data, "user1", secret, 1), a);
  assert.equal(decodeAction(data, "user2", secret, 1), null);
  assert.equal(decodeAction(data, "user1", secret, 10001), null);
  assert.equal(decodeAction(data + "x", "user1", secret, 1), null);
  assert.ok(data.length <= 300);
});
test("only explicit commands trigger registration, not conversation", () => {
  assert.equal(registrationCommand("参加"), "join");
  assert.equal(registrationCommand(" キャンセル "), "cancel");
  for (const text of ["参加できない", "参加した方がいい？", "相談", "不参加かもしれない"]) assert.equal(registrationCommand(text), null);
});
