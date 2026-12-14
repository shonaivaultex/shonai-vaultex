import assert from "node:assert/strict";
import test from "node:test";
import { competitionDisplayRecord, personalBestCandidates, bestPerformanceValue } from "./performance-record-values.ts";

test("a wind-assisted meet best remains visible while the legal attempt remains PB eligible", () => {
  const record = { category: "走幅跳", value: 7.28, wind_speed: 1, performance_record_details: [
    { value: 7.28, wind_speed: 1, status: "valid" },
    { value: 7.5, wind_speed: 2.5, status: "valid" },
    { value: 8, wind_speed: 0, status: "foul" },
  ] };
  assert.equal(competitionDisplayRecord(record).value, 7.5);
  assert.equal(bestPerformanceValue(personalBestCandidates([record]))?.value, 7.28);
  assert.equal(record.value, 7.28);
});
test("sprint history uses the fastest round but PB excludes wind over +2.0", () => {
  const record = { category: "100m", value: 10.7, wind_speed: 2.1, performance_record_details: [
    { value: 10.8, wind_speed: 2, status: "valid" },
    { value: 10.7, wind_speed: 2.1, status: "valid" },
  ] };
  assert.equal(competitionDisplayRecord(record).value, 10.7);
  assert.equal(bestPerformanceValue(personalBestCandidates([record]))?.value, 10.8);
});
test("only wind-assisted marks never produce a PB", () => {
  assert.deepEqual(personalBestCandidates([{ category: "走幅跳", value: 7.5, wind_speed: 3 }]), []);
});
test("wind does not exclude events without wind restrictions", () => {
  assert.equal(personalBestCandidates([{ category: "砲丸投", value: 10, wind_speed: 3 }]).length, 1);
});
