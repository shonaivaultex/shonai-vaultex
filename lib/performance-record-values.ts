import { isWindLegalForRanking, unitMap } from "./performance-events.ts";

type Detail = { value: number | string | null; wind_speed?: number | string | null; status: string };
type RecordValue = {
  category: string;
  value: number | string | null;
  wind_speed?: number | string | null;
  performance_record_details?: Detail[] | null;
};

// Preserve the original row and its metadata; only choose the value shown in each context.
export function performanceValueCandidates<T extends RecordValue>(record: T): T[] {
  const details = (record.performance_record_details ?? [])
    .filter((detail) => detail.status === "valid" && detail.value !== null && Number(detail.value) > 0)
    .map((detail) => ({ ...record, value: detail.value, wind_speed: detail.wind_speed ?? null } as T));
  return [record, ...details].filter((candidate) => candidate.value !== null && Number.isFinite(Number(candidate.value)) && Number(candidate.value) > 0);
}

export function bestPerformanceValue<T extends RecordValue>(records: T[]): T | null {
  return records.reduce<T | null>((best, record) => {
    if (!best) return record;
    const lowerIsBetter = ["秒", "分"].includes(unitMap[record.category]);
    return (lowerIsBetter ? Number(record.value) < Number(best.value) : Number(record.value) > Number(best.value)) ? record : best;
  }, null);
}

export function competitionDisplayRecord<T extends RecordValue>(record: T): T {
  return bestPerformanceValue(performanceValueCandidates(record)) ?? record;
}

export function personalBestCandidates<T extends RecordValue>(records: T[]): T[] {
  return records.flatMap(performanceValueCandidates)
    .filter((record) => isWindLegalForRanking(record.category, record.wind_speed));
}
