/**
 * データベースリポジトリ（CRUD操作）
 */

import { db } from './db';
import type { TermCard, TermProgress } from '../domain/models';

// ======== Cards ========

/** 全カードを取得 */
export async function getAllCards(): Promise<TermCard[]> {
    return db.cards.toArray();
}

/** カテゴリ別にカードを取得 */
export async function getCardsByCategory(category: string): Promise<TermCard[]> {
    return db.cards.where('category').equals(category).toArray();
}

/** IDでカードを取得 */
export async function getCardById(id: string): Promise<TermCard | undefined> {
    return db.cards.get(id);
}

/** termの部分一致検索（大文字小文字無視） */
export async function searchCards(query: string): Promise<TermCard[]> {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    const allCards = await db.cards.toArray();
    return allCards.filter(
        card =>
            card.term.toLowerCase().includes(lowerQuery) ||
            card.short.toLowerCase().includes(lowerQuery),
    );
}

/** カードを一括挿入 */
export async function bulkInsertCards(cards: TermCard[]): Promise<void> {
    await db.cards.bulkPut(cards);
}

// ======== Progress ========

/** 全進捗を取得 */
export async function getAllProgress(): Promise<TermProgress[]> {
    return db.progress.toArray();
}

/** 特定の用語の進捗を取得 */
export async function getProgress(termId: string): Promise<TermProgress | undefined> {
    return db.progress.get(termId);
}

/** 進捗を更新（なければ作成） */
export async function upsertProgress(progress: TermProgress): Promise<void> {
    await db.progress.put(progress);
}

/** 進捗を一括挿入 */
export async function bulkInsertProgress(progresses: TermProgress[]): Promise<void> {
    await db.progress.bulkPut(progresses);
}

/** 復習対象のカードを取得（dueAt <= now） */
export async function getDueCards(): Promise<TermProgress[]> {
    const now = Date.now();
    return db.progress
        .where('dueAt')
        .belowOrEqual(now)
        .and(p => p.stage >= 1)
        .toArray();
}

/** 新規学習対象のカードを取得（stage=1 で dueAt=0） */
export async function getNewCards(limit: number): Promise<TermProgress[]> {
    return db.progress
        .where('stage')
        .equals(1)
        .and(p => p.dueAt === 0 || p.seen === 0)
        .limit(limit)
        .toArray();
}

// ======== Meta ========

/** メタデータを取得 */
export async function getMeta(key: string): Promise<string | number | undefined> {
    const record = await db.meta.get(key);
    return record?.value;
}

/** メタデータを設定 */
export async function setMeta(key: string, value: string | number): Promise<void> {
    await db.meta.put({ key, value });
}

/** ローカルタイムゾーンでの「YYYY-MM-DD」を取得 */
function getLocalDateStr(date: Date = new Date()): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

/** 指定した日付文字列（YYYY-MM-DD）の前日を取得 */
function getPreviousDateStr(dateStr: string): string {
    const [y, m, d] = dateStr.split('-').map(Number);
    const date = new Date(y, m - 1, d - 1);
    return getLocalDateStr(date);
}

/** 今日の学習回数を取得 */
export async function getTodayReviewCount(): Promise<number> {
    const todayKey = `reviews_${getLocalDateStr()}`;
    const val = await getMeta(todayKey);
    return typeof val === 'number' ? val : 0;
}

/** 今日の学習回数をインクリメント */
export async function incrementTodayReviewCount(): Promise<number> {
    const todayKey = `reviews_${getLocalDateStr()}`;
    const current = await getTodayReviewCount();
    const next = current + 1;
    await setMeta(todayKey, next);
    return next;
}

/** 合計学習回数を取得 */
export async function getTotalReviewCount(): Promise<number> {
    const val = await getMeta('totalReviews');
    return typeof val === 'number' ? val : 0;
}

/** 合計学習回数をインクリメント */
export async function incrementTotalReviewCount(): Promise<number> {
    const current = await getTotalReviewCount();
    const next = current + 1;
    await setMeta('totalReviews', next);
    return next;
}

/** 開封済みパック数を取得 */
export async function getPacksOpened(): Promise<number> {
    const val = await getMeta('packsOpened');
    return typeof val === 'number' ? val : 0;
}

/** 開封済みパック数をインクリメント */
export async function incrementPacksOpened(): Promise<number> {
    const current = await getPacksOpened();
    const next = current + 1;
    await setMeta('packsOpened', next);
    return next;
}

/** 連続学習日数（ストリーク）を取得 */
export async function getStreak(): Promise<number> {
    const allMeta = await db.meta.toArray();
    const reviewDates = allMeta
        .filter(m => m.key.startsWith('reviews_') && typeof m.value === 'number' && m.value > 0)
        .map(m => m.key.replace('reviews_', ''))
        .sort((a, b) => b.localeCompare(a)); // 降順

    if (reviewDates.length === 0) return 0;

    const todayStr = getLocalDateStr();
    const yesterdayStr = getPreviousDateStr(todayStr);

    let streak = 0;
    let currentDateStr = todayStr;

    // 今日が未学習なら、昨日から確認スタート。機能も未学習ならストリーク0。
    if (!reviewDates.includes(todayStr)) {
        if (reviewDates.includes(yesterdayStr)) {
            currentDateStr = yesterdayStr;
        } else {
            return 0; // ストリーク途切れ
        }
    }

    // 連続しているかさかのぼって確認
    for (const d of reviewDates) {
        if (d > currentDateStr) continue; // 未来の日付は無視（異常値対策）

        if (d === currentDateStr) {
            streak++;
            currentDateStr = getPreviousDateStr(currentDateStr); // 次の確認対象を前日に
        } else if (d < currentDateStr) {
            // 期待する日付より過去になった＝途切れた
            break;
        }
    }

    return streak;
}
