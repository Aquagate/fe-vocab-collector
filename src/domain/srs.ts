/**
 * SRS（間隔反復）スケジューラ
 * SM-2アルゴリズムベース + クランプ付き
 */

import type { TermProgress, ReviewResult } from './models';

/** ease の下限・上限 */
const EASE_MIN = 1.3;
const EASE_MAX = 3.0;

/** interval の下限・上限（日数） */
const INTERVAL_MIN = 1;
const INTERVAL_MAX = 365;

/** 1日のミリ秒 */
const DAY_MS = 24 * 60 * 60 * 1000;

/** 値をクランプする */
function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}

/**
 * 評価に応じて次回復習スケジュールを計算する
 * @param progress 現在の進捗
 * @param result 今回の評価
 * @returns 更新後の進捗（新しいオブジェクト）
 */
export function calculateNext(
    progress: TermProgress,
    result: ReviewResult,
): TermProgress {
    const now = Date.now();
    let { ease, intervalDays } = progress;
    let { recallOk, recallNg, seen, familiarity, stage } = progress;

    seen += 1;

    switch (result) {
        case 'again':
            // リセット: 間隔を1日に戻す
            recallNg += 1;
            ease = clamp(ease - 0.2, EASE_MIN, EASE_MAX);
            intervalDays = INTERVAL_MIN;
            familiarity = Math.max(0, familiarity - 0.1);
            break;

        case 'hard':
            // 微増: 間隔を1.2倍
            recallOk += 1;
            ease = clamp(ease - 0.15, EASE_MIN, EASE_MAX);
            intervalDays = intervalDays === 0
                ? INTERVAL_MIN
                : clamp(Math.ceil(intervalDays * 1.2), INTERVAL_MIN, INTERVAL_MAX);
            familiarity = Math.min(1, familiarity + 0.02);
            break;

        case 'good':
            // 標準: 間隔をease倍
            recallOk += 1;
            ease = clamp(ease, EASE_MIN, EASE_MAX);
            intervalDays = intervalDays === 0
                ? INTERVAL_MIN
                : clamp(Math.ceil(intervalDays * ease), INTERVAL_MIN, INTERVAL_MAX);
            familiarity = Math.min(1, familiarity + 0.05);
            break;

        case 'easy':
            // 大幅延長: 間隔をease*1.3倍
            recallOk += 1;
            ease = clamp(ease + 0.15, EASE_MIN, EASE_MAX);
            intervalDays = intervalDays === 0
                ? 4
                : clamp(Math.ceil(intervalDays * ease * 1.3), INTERVAL_MIN, INTERVAL_MAX);
            familiarity = Math.min(1, familiarity + 0.1);
            break;
    }

    // 進化段階の計算
    stage = calculateStage(familiarity, recallOk, stage);

    const dueAt = now + intervalDays * DAY_MS;

    return {
        ...progress,
        seen,
        recallOk,
        recallNg,
        ease,
        intervalDays,
        familiarity,
        stage,
        dueAt,
        lastResult: result,
    };
}

/**
 * 進化段階を計算する
 * 0=未確認, 1=発見, 2=学習中, 3=習得中, 4=マスター
 */
function calculateStage(
    familiarity: number,
    recallOk: number,
    currentStage: TermProgress['stage'],
): TermProgress['stage'] {
    // 段階は下がらない（最低でも現在段階を維持）
    if (familiarity >= 0.8 && recallOk >= 10) return Math.max(currentStage, 4) as TermProgress['stage'];
    if (familiarity >= 0.5 && recallOk >= 5) return Math.max(currentStage, 3) as TermProgress['stage'];
    if (familiarity >= 0.2 && recallOk >= 2) return Math.max(currentStage, 2) as TermProgress['stage'];
    if (recallOk >= 1) return Math.max(currentStage, 1) as TermProgress['stage'];
    return currentStage;
}
