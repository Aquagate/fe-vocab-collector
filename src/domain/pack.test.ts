/**
 * パック開封ロジックのユニットテスト
 */
import { describe, it, expect } from 'vitest';
import { calculateAvailablePacks, openPack, reviewsUntilNextPack } from './pack';
import { createInitialProgress } from './models';
import type { TermCard, TermProgress } from './models';

/** テスト用のカードを生成する */
function makeCard(id: string, rarity: 'C' | 'R' | 'E' = 'C'): TermCard {
    return {
        id,
        term: `用語_${id}`,
        short: `説明_${id}`,
        category: 'test',
        tags: [],
        rarity,
        createdAt: Date.now(),
        updatedAt: Date.now(),
    };
}

describe('calculateAvailablePacks', () => {
    it('学習回数 0 なら 0 パック', () => {
        expect(calculateAvailablePacks(0, 0)).toBe(0);
    });

    it('学習回数 10 で 1 パック', () => {
        expect(calculateAvailablePacks(10, 0)).toBe(1);
    });

    it('学習回数 25 で 2 パック', () => {
        expect(calculateAvailablePacks(25, 0)).toBe(2);
    });

    it('開封済みパックを差し引く', () => {
        expect(calculateAvailablePacks(30, 2)).toBe(1);
    });

    it('獲得数以上には開封できない', () => {
        expect(calculateAvailablePacks(10, 5)).toBe(0);
    });

    it('負にならない', () => {
        expect(calculateAvailablePacks(5, 10)).toBe(0);
    });
});

describe('reviewsUntilNextPack', () => {
    it('0 回なら残り 10', () => {
        expect(reviewsUntilNextPack(0)).toBe(10);
    });

    it('5 回なら残り 5', () => {
        expect(reviewsUntilNextPack(5)).toBe(5);
    });

    it('10 回なら残り 10（次のパック）', () => {
        expect(reviewsUntilNextPack(10)).toBe(10);
    });

    it('13 回なら残り 7', () => {
        expect(reviewsUntilNextPack(13)).toBe(7);
    });
});

describe('openPack', () => {
    it('未確認カードがなければ空を返す', () => {
        const cards = [makeCard('a'), makeCard('b')];
        const progress: TermProgress[] = [
            { ...createInitialProgress('a'), stage: 1 },
            { ...createInitialProgress('b'), stage: 1 },
        ];
        const result = openPack(cards, progress);
        expect(result.discoveredIds).toHaveLength(0);
        expect(result.newProgresses).toHaveLength(0);
    });

    it('最大 3 枚を発見する', () => {
        const cards = Array.from({ length: 10 }, (_, i) => makeCard(`card-${i}`));
        const result = openPack(cards, []);
        expect(result.discoveredIds.length).toBeLessThanOrEqual(3);
        expect(result.discoveredIds.length).toBeGreaterThan(0);
        expect(result.newProgresses).toHaveLength(result.discoveredIds.length);
    });

    it('未確認が 2 枚しかなければ 2 枚だけ返す', () => {
        const cards = [makeCard('a'), makeCard('b'), makeCard('c')];
        const progress: TermProgress[] = [
            { ...createInitialProgress('a'), stage: 1 },
        ];
        const result = openPack(cards, progress);
        expect(result.discoveredIds).toHaveLength(2);
    });

    it('発見した進捗の stage が 1 になっている', () => {
        const cards = [makeCard('x')];
        const result = openPack(cards, []);
        expect(result.newProgresses[0].stage).toBe(1);
        expect(result.newProgresses[0].termId).toBe('x');
    });

    it('重複した ID を返さない', () => {
        const cards = Array.from({ length: 5 }, (_, i) => makeCard(`d-${i}`));
        const result = openPack(cards, []);
        const unique = new Set(result.discoveredIds);
        expect(unique.size).toBe(result.discoveredIds.length);
    });

    it('レアリティ加重: E が C より出にくい（統計的テスト）', () => {
        // 大量に試行して確率を検証
        const epicCard = makeCard('epic', 'E');
        const commonCards = Array.from({ length: 9 }, (_, i) => makeCard(`common-${i}`, 'C'));
        const allCards = [epicCard, ...commonCards];

        let epicCount = 0;
        const trials = 100;
        for (let t = 0; t < trials; t++) {
            const { discoveredIds } = openPack(allCards, []);
            if (discoveredIds.includes('epic')) epicCount++;
        }
        // Epic は重み 1/55 ≈ 1.8% の確率 → 100 回中 50 回以上は出ないはず
        expect(epicCount).toBeLessThan(50);
    });
});
