/**
 * SRSスケジューラのユニットテスト
 * calculateNext と calculateStage の挙動を検証する
 */
import { describe, it, expect } from 'vitest';
import { calculateNext } from './srs';
import { createInitialProgress } from './models';
import type { TermProgress, ReviewResult } from './models';

/** テスト用の初期進捗を生成する（stage=1: 発見済み） */
function makeProgress(overrides: Partial<TermProgress> = {}): TermProgress {
    return {
        ...createInitialProgress('test-term'),
        stage: 1,
        ...overrides,
    };
}

describe('calculateNext', () => {
    describe('Again 評価', () => {
        it('intervalDays を 1 にリセットする', () => {
            const p = makeProgress({ intervalDays: 10, ease: 2.5 });
            const result = calculateNext(p, 'again');
            expect(result.intervalDays).toBe(1);
        });

        it('ease を 0.2 減少させる（下限 1.3）', () => {
            const p = makeProgress({ ease: 2.5 });
            const result = calculateNext(p, 'again');
            expect(result.ease).toBeCloseTo(2.3, 1);
        });

        it('ease を 1.3 未満にしない', () => {
            const p = makeProgress({ ease: 1.3 });
            const result = calculateNext(p, 'again');
            expect(result.ease).toBe(1.3);
        });

        it('recallNg をインクリメントする', () => {
            const p = makeProgress({ recallNg: 2 });
            const result = calculateNext(p, 'again');
            expect(result.recallNg).toBe(3);
        });

        it('familiarity を 0.1 減少させる（下限 0）', () => {
            const p = makeProgress({ familiarity: 0.05 });
            const result = calculateNext(p, 'again');
            expect(result.familiarity).toBe(0);
        });
    });

    describe('Hard 評価', () => {
        it('intervalDays を 1.2 倍にする', () => {
            const p = makeProgress({ intervalDays: 10 });
            const result = calculateNext(p, 'hard');
            expect(result.intervalDays).toBe(12);
        });

        it('intervalDays=0 なら 1 にする', () => {
            const p = makeProgress({ intervalDays: 0 });
            const result = calculateNext(p, 'hard');
            expect(result.intervalDays).toBe(1);
        });

        it('ease を 0.15 減少させる', () => {
            const p = makeProgress({ ease: 2.5 });
            const result = calculateNext(p, 'hard');
            expect(result.ease).toBeCloseTo(2.35, 2);
        });

        it('recallOk をインクリメントする', () => {
            const p = makeProgress({ recallOk: 3 });
            const result = calculateNext(p, 'hard');
            expect(result.recallOk).toBe(4);
        });
    });

    describe('Good 評価', () => {
        it('intervalDays を ease 倍にする', () => {
            const p = makeProgress({ intervalDays: 10, ease: 2.5 });
            const result = calculateNext(p, 'good');
            expect(result.intervalDays).toBe(25);
        });

        it('intervalDays=0 なら 1 にする', () => {
            const p = makeProgress({ intervalDays: 0, ease: 2.5 });
            const result = calculateNext(p, 'good');
            expect(result.intervalDays).toBe(1);
        });

        it('ease を変えない', () => {
            const p = makeProgress({ ease: 2.5 });
            const result = calculateNext(p, 'good');
            expect(result.ease).toBe(2.5);
        });
    });

    describe('Easy 評価', () => {
        it('intervalDays を ease*1.3 倍にする', () => {
            const p = makeProgress({ intervalDays: 10, ease: 2.5 });
            const result = calculateNext(p, 'easy');
            // ease は 2.65 に上昇、10 * 2.65 * 1.3 ≈ 34.45 → 35
            expect(result.intervalDays).toBe(35);
        });

        it('intervalDays=0 なら 4 にする', () => {
            const p = makeProgress({ intervalDays: 0 });
            const result = calculateNext(p, 'easy');
            expect(result.intervalDays).toBe(4);
        });

        it('ease を 0.15 増加させる（上限 3.0）', () => {
            const p = makeProgress({ ease: 2.5 });
            const result = calculateNext(p, 'easy');
            expect(result.ease).toBeCloseTo(2.65, 2);
        });

        it('ease を 3.0 超にしない', () => {
            const p = makeProgress({ ease: 3.0 });
            const result = calculateNext(p, 'easy');
            expect(result.ease).toBe(3.0);
        });
    });

    describe('共通', () => {
        it('seen をインクリメントする', () => {
            const p = makeProgress({ seen: 5 });
            const result = calculateNext(p, 'good');
            expect(result.seen).toBe(6);
        });

        it('lastResult を更新する', () => {
            const p = makeProgress();
            for (const r of ['again', 'hard', 'good', 'easy'] as ReviewResult[]) {
                const result = calculateNext(p, r);
                expect(result.lastResult).toBe(r);
            }
        });

        it('dueAt が将来の時刻に設定される', () => {
            const p = makeProgress({ intervalDays: 1 });
            const before = Date.now();
            const result = calculateNext(p, 'good');
            expect(result.dueAt).toBeGreaterThan(before);
        });

        it('intervalDays が 365 を超えない', () => {
            const p = makeProgress({ intervalDays: 300, ease: 3.0 });
            const result = calculateNext(p, 'easy');
            expect(result.intervalDays).toBeLessThanOrEqual(365);
        });

        it('元のオブジェクトを変更しない（イミュータブル）', () => {
            const p = makeProgress({ seen: 0, ease: 2.5 });
            const result = calculateNext(p, 'good');
            expect(p.seen).toBe(0);
            expect(p.ease).toBe(2.5);
            expect(result).not.toBe(p);
        });
    });

    describe('ステージ進化', () => {
        it('recallOk=1 で stage≧1 になる', () => {
            const p = makeProgress({ stage: 0, recallOk: 0, familiarity: 0 });
            const result = calculateNext(p, 'good');
            expect(result.stage).toBeGreaterThanOrEqual(1);
        });

        it('familiarity≧0.2 かつ recallOk≧2 で stage≧2 になる', () => {
            const p = makeProgress({ stage: 1, recallOk: 1, familiarity: 0.18 });
            const result = calculateNext(p, 'good');
            // familiarity は 0.23 に、recallOk は 2 に
            expect(result.stage).toBeGreaterThanOrEqual(2);
        });

        it('ステージは下がらない', () => {
            const p = makeProgress({ stage: 3, recallOk: 0, familiarity: 0.1 });
            const result = calculateNext(p, 'again');
            expect(result.stage).toBeGreaterThanOrEqual(3);
        });

        it('十分な学習で stage=4（マスター）に到達する', () => {
            let p = makeProgress({ stage: 1, recallOk: 9, familiarity: 0.78 });
            const result = calculateNext(p, 'good');
            // recallOk=10, familiarity=0.83
            expect(result.stage).toBe(4);
        });
    });
});
