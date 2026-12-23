// unit-671 KNOWN NEGATIVE. Two statements, no imports, no `any`, nothing resolvable to get wrong.
// Exists so that "0 errors" somewhere in this census is a reading and not the census's resting state:
// a detector that fires on everything is as dead as one that fires on nothing. Deliberately NOT
// `held669.test.ts`, which is this unit's QUESTION (P7) — a control that is also the claim cannot
// say which of the two reddened.
export const knClean: number = 1;
export function knCleanTwice(n: number): number {
  return n * 2;
}
