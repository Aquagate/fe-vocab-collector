/**
 * 学習画面（フラッシュカード）
 * カードを順に出題し、Again/Hard/Good/Easy で評価
 */
import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    getAllCards,
    getAllProgress,
    getDueCards,
    getNewCards,
    upsertProgress,
    incrementTodayReviewCount,
    incrementTotalReviewCount,
    getTodayReviewCount,
    getTotalReviewCount,
} from '../db/repo';
import { calculateNext } from '../domain/srs';
import { reviewsUntilNextPack } from '../domain/pack';
import type { TermCard, TermProgress, ReviewResult } from '../domain/models';
import { audioSynth } from '../utils/audio';

/** 1セッションの新規カード上限 */
const NEW_CARDS_PER_SESSION = 5;

export function Study() {
    const navigate = useNavigate();
    const [deck, setDeck] = useState<{ card: TermCard; progress: TermProgress }[]>([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const [loading, setLoading] = useState(true);
    const [todayCount, setTodayCount] = useState(0);
    const [untilPack, setUntilPack] = useState(0);
    const [sessionDone, setSessionDone] = useState(false);
    const [reviewedCount, setReviewedCount] = useState(0);

    // デッキを構築
    useEffect(() => {
        async function buildDeck() {
            const [allCards] = await Promise.all([
                getAllCards(),
                getAllProgress(),
            ]);
            // progressMapは今後の拡張用（重複排除等）に使用予定
            const cardMap = new Map(allCards.map(c => [c.id, c]));

            // 復習対象 (due)
            const dueProgresses = await getDueCards();
            const dueItems = dueProgresses
                .filter(p => cardMap.has(p.termId))
                .map(p => ({ card: cardMap.get(p.termId)!, progress: p }));

            // 新規カード（発見済みだが未学習）
            const newProgresses = await getNewCards(NEW_CARDS_PER_SESSION);
            const newItems = newProgresses
                .filter(p => cardMap.has(p.termId))
                .map(p => ({ card: cardMap.get(p.termId)!, progress: p }));

            // シャッフル
            const combined = [...dueItems, ...newItems];
            for (let i = combined.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [combined[i], combined[j]] = [combined[j], combined[i]];
            }

            const [today, total] = await Promise.all([
                getTodayReviewCount(),
                getTotalReviewCount(),
            ]);

            setDeck(combined);
            setTodayCount(today);
            setUntilPack(reviewsUntilNextPack(total));
            setLoading(false);

            if (combined.length === 0) {
                setSessionDone(true);
            }
        }
        buildDeck();
    }, []);

    // 評価を処理
    const handleReview = useCallback(async (result: ReviewResult) => {
        if (currentIdx >= deck.length) return;

        if (result === 'again') {
            audioSynth.playIncorrect();
        } else {
            audioSynth.playCorrect();
        }

        const { progress } = deck[currentIdx];
        const updated = calculateNext(progress, result);
        await upsertProgress(updated);
        const [newToday, newTotal] = await Promise.all([
            incrementTodayReviewCount(),
            incrementTotalReviewCount(),
        ]);


        setTodayCount(newToday);
        setUntilPack(reviewsUntilNextPack(newTotal));
        setReviewedCount(prev => prev + 1);

        // 次のカードへ
        setFlipped(false);
        if (currentIdx + 1 >= deck.length) {
            setSessionDone(true);
        } else {
            setCurrentIdx(prev => prev + 1);
        }
    }, [currentIdx, deck]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-pulse-soft text-[var(--color-accent)]">デッキを準備中...</div>
            </div>
        );
    }

    // セッション完了
    if (sessionDone) {
        return (
            <div className="px-4 py-6 max-w-lg mx-auto text-center">
                <div className="py-12 animate-slide-up">
                    <div className="text-5xl mb-4 animate-float">🎉</div>
                    <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
                        おつかれさま！
                    </h2>
                    <p className="text-[var(--color-text-secondary)] mb-2">
                        今回 {reviewedCount} 枚を学習しました
                    </p>
                    <div className="achievement-badge inline-block mb-6">
                        ✨ 今日の合計: {todayCount} 回
                        {todayCount >= 10 && ' 🌟'}
                        {todayCount >= 30 && ' ⚡'}
                    </div>

                    {untilPack <= 0 ? (
                        <button
                            onClick={() => navigate('/pack')}
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-[var(--color-accent)] to-[var(--rarity-e)] text-white font-semibold cursor-pointer border-none animate-pack-glow mb-3"
                        >
                            🎁 パックを開封する！
                        </button>
                    ) : (
                        <p className="text-sm text-[var(--color-text-muted)] mb-3">
                            次のパックまであと {untilPack} 回
                        </p>
                    )}

                    <div className="flex gap-3 mt-4">
                        <button
                            onClick={() => window.location.reload()}
                            className="flex-1 py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold cursor-pointer border-none"
                        >
                            もう1セッション
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="flex-1 py-3 rounded-xl bg-[var(--color-bg-card)] text-[var(--color-text-primary)] font-semibold cursor-pointer border-none"
                        >
                            図鑑に戻る
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const current = deck[currentIdx];
    const { card } = current;

    return (
        <div className="px-4 py-6 max-w-lg mx-auto">
            {/* ヘッダー */}
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-bold text-[var(--color-text-primary)]">📝 学習</h1>
                <div className="text-sm text-[var(--color-text-secondary)]">
                    {currentIdx + 1} / {deck.length}
                </div>
            </div>

            {/* プログレスバー */}
            <div className="progress-bar-track mb-6">
                <div
                    className="progress-bar-fill"
                    style={{ width: `${((currentIdx) / deck.length) * 100}%` }}
                />
            </div>

            {/* パックまでの通知 */}
            <div className="text-xs text-[var(--color-text-muted)] text-center mb-4">
                次のパックまであと {untilPack} 回
            </div>

            {/* フラッシュカード */}
            <div
                className="flashcard mb-6 cursor-pointer"
                onClick={() => !flipped && setFlipped(true)}
            >
                <div className={`relative w-full min-h-[220px] ${flipped ? '' : ''}`}>
                    {!flipped ? (
                        // 表面（用語名のみ）
                        <div className="flex flex-col items-center justify-center min-h-[220px] rounded-2xl bg-[var(--color-bg-secondary)] border-2 border-[var(--color-border)] p-6">
                            <p className="text-2xl font-bold text-[var(--color-text-primary)] text-center mb-2">
                                {card.term}
                            </p>
                            <p className="text-sm text-[var(--color-text-muted)]">
                                タップで答えを表示
                            </p>
                        </div>
                    ) : (
                        // 裏面（説明）
                        <div className="animate-slide-up flex flex-col items-center justify-center min-h-[220px] rounded-2xl bg-[var(--color-bg-secondary)] border-2 border-[var(--color-accent)] p-6">
                            <p className="text-xl font-bold text-[var(--color-accent-light)] text-center mb-3">
                                {card.term}
                            </p>
                            <p className="text-[var(--color-text-primary)] text-center leading-relaxed">
                                {card.short}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* 評価ボタン（裏面表示時のみ） */}
            {flipped && (
                <div className="flex gap-2 animate-slide-up">
                    <button className="review-btn again" onClick={() => handleReview('again')}>
                        Again
                    </button>
                    <button className="review-btn hard" onClick={() => handleReview('hard')}>
                        Hard
                    </button>
                    <button className="review-btn good" onClick={() => handleReview('good')}>
                        Good
                    </button>
                    <button className="review-btn easy" onClick={() => handleReview('easy')}>
                        Easy
                    </button>
                </div>
            )}
        </div>
    );
}
