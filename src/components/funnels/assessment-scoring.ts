/**
 * CRO Opportunity Assessment scoring: pure, typed, no DOM, no question text (so it stays tiny in the
 * client bundle). The question bank lives in `src/data/funnels-assessment.ts`; the page renders each
 * option's points into the radio `value`, and the script hands the answers to `scoreAssessment`.
 *
 * Model:
 * - Each option is worth its position (1 = least mature). A question's max is its option count.
 * - "Not applicable" answers (e.g. "We don't offer subscriptions") are skipped entirely.
 * - Area score = points ÷ max points in that area. Overall = points ÷ max across every scored answer,
 *   including the final resources question, which isn't part of any area.
 * - Stage comes from the overall percentage (thresholds below, same as the original).
 */

export type AreaKey = 'patterns' | 'proof' | 'perception';
export type PartKey = AreaKey | 'final';

export interface Answer {
  part: PartKey;
  /** Points for the chosen option, or `null` for a not-applicable answer. */
  points: number | null;
  /** Points for the best option of this question. */
  max: number;
}

export interface Stage {
  index: number;
  name: string;
  /** Lowest percentage (inclusive) that lands in this stage. */
  min: number;
  max: number;
}

export const STAGES: readonly Stage[] = [
  { index: 1, name: 'Resource Constrained', min: 0, max: 49 },
  { index: 2, name: 'Tactically Trapped', min: 50, max: 64 },
  { index: 3, name: 'Strategically Stalled', min: 65, max: 79 },
  { index: 4, name: 'Optimization Accelerators', min: 80, max: 89 },
  { index: 5, name: 'CRO Visionaries', min: 90, max: 100 },
];

export const AREAS: readonly { key: AreaKey; name: string }[] = [
  { key: 'patterns', name: 'Patterns' },
  { key: 'proof', name: 'Proof' },
  { key: 'perception', name: 'Perception' },
];

export interface AreaScore {
  key: AreaKey;
  name: string;
  percent: number;
  stage: Stage;
}

export interface AssessmentResult {
  percent: number;
  stage: Stage;
  /** The stage above, or `null` at the top. */
  next: Stage | null;
  areas: AreaScore[];
  strongest: AreaKey;
  /** The weakest area: where the biggest opportunity sits. */
  opportunity: AreaKey;
}

export function stageFor(percent: number): Stage {
  const p = Math.round(percent);
  return STAGES.find((s) => p >= s.min && p <= s.max) ?? STAGES[0]!;
}

const pct = (points: number, max: number) => (max ? Math.round((points / max) * 100) : 0);

export function scoreAssessment(answers: readonly Answer[]): AssessmentResult {
  const totals: Record<PartKey, { points: number; max: number }> = {
    patterns: { points: 0, max: 0 },
    proof: { points: 0, max: 0 },
    perception: { points: 0, max: 0 },
    final: { points: 0, max: 0 },
  };
  for (const a of answers) {
    if (a.points === null) continue;
    totals[a.part].points += a.points;
    totals[a.part].max += a.max;
  }

  const all = Object.values(totals).reduce((acc, t) => ({ points: acc.points + t.points, max: acc.max + t.max }), {
    points: 0,
    max: 0,
  });
  return resultFrom(pct(all.points, all.max), {
    patterns: pct(totals.patterns.points, totals.patterns.max),
    proof: pct(totals.proof.points, totals.proof.max),
    perception: pct(totals.perception.points, totals.perception.max),
  });
}

/** Builds the full result from percentages. Also used to render the static sample cards. */
export function resultFrom(percent: number, areaPercents: Record<AreaKey, number>): AssessmentResult {
  const stage = stageFor(percent);
  const areas = AREAS.map(({ key, name }) => ({ key, name, percent: areaPercents[key], stage: stageFor(areaPercents[key]) }));
  // Stable sort keeps the original area order on ties; strongest and opportunity are always different.
  const ranked = [...areas].sort((a, b) => b.percent - a.percent);
  return {
    percent,
    stage,
    next: STAGES[stage.index] ?? null,
    areas,
    strongest: ranked[0]!.key,
    opportunity: ranked[ranked.length - 1]!.key,
  };
}

/** The one-line explanation under the stage name. */
export function stageSummary(r: Pick<AssessmentResult, 'stage' | 'next'>): string {
  const head = `Stage ${r.stage.index} of ${STAGES.length}.`;
  return r.next
    ? `${head} The next stage, ${r.next.name}, starts at ${r.next.min}%.`
    : `${head} That's the top stage: about 1 in 10 brands get here.`;
}
