/**
 * パック開封ロジック
 * 学習回数に応じてパックが付与され、開封で未確認カードが「発見」になる
 */

import type { TermCard, TermProgress } from './models';
import { createInitialProgress } from './models';

/** パック獲得に必要な学習回数 */
const REVIEWS_PER_PACK = 10;

/** 1パックで発見できるカード数 */
const CARDS_PER_PACK = 3;

/**
 * 獲得可能なパック数を計算する
 * @param totalReviews 合計学習回数
 * @param packsOpened 既に開封したパック数
 * @returns 未開封パック数
 */
export function calculateAvailablePacks(
    totalReviews: number,
    packsOpened: number,
): number {
    const totalEarned = Math.floor(totalReviews / REVIEWS_PER_PACK);
    return Math.max(0, totalEarned - packsOpened);
}

/**
 * パックを開封し、未確認カードを「発見」にする
 * @param allCards 全カード
 * @param allProgress 全進捗
 * @returns 発見されたカードIDリストと更新された進捗リスト
 */
export function openPack(
    allCards: TermCard[],
    allProgress: TermProgress[],
): { discoveredIds: string[]; newProgresses: TermProgress[] } {
    // 進捗が無い（=未確認）カードを探す
    const progressMap = new Map(allProgress.map(p => [p.termId, p]));
    const undiscovered = allCards.filter(c => !progressMap.has(c.id));

    if (undiscovered.length === 0) {
        return { discoveredIds: [], newProgresses: [] };
    }

    // レアリティに応じた重み付きランダム選択
    const weighted = undiscovered.map(card => ({
        card,
        weight: card.rarity === 'E' ? 1 : card.rarity === 'R' ? 3 : 6,
    }));
    const selected: TermCard[] = [];
    const remaining = [...weighted];
    const count = Math.min(CARDS_PER_PACK, remaining.length);

    for (let i = 0; i < count; i++) {
        let rand = Math.random() * remaining.reduce((s, w) => s + w.weight, 0);
        let idx = 0;
        for (let j = 0; j < remaining.length; j++) {
            rand -= remaining[j].weight;
            if (rand <= 0) {
                idx = j;
                break;
            }
        }
        selected.push(remaining[idx].card);
        remaining.splice(idx, 1);
    }

    // 発見された用語のprogressを作成（stage=1: 発見済み）
    const newProgresses = selected.map(card => ({
        ...createInitialProgress(card.id),
        stage: 1 as const,
    }));

    return {
        discoveredIds: selected.map(c => c.id),
        newProgresses,
    };
}

/**
 * パック獲得に必要な残り学習回数を返す
 */
export function reviewsUntilNextPack(totalReviews: number): number {
    return REVIEWS_PER_PACK - (totalReviews % REVIEWS_PER_PACK);
}

export { REVIEWS_PER_PACK, CARDS_PER_PACK };
