// 記録当時の学年。DBの school_grade は小1〜大4のみ保存でき、
// 社会人・不明は未入力（null）として扱い、学年別ランキングには含めない。
export const schoolGradeOptions = [
  ...Array.from({ length: 6 }, (_, index) => `小${index + 1}`),
  ...["中", "高"].flatMap((school) => [1, 2, 3].map((year) => `${school}${year}`)),
  ...[1, 2, 3, 4].map((year) => `大${year}`),
];
