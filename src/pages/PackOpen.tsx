/**
 * パック開封画面
 * 素敵な演出で未確認カードを「発見」する
 */
import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    getAllCards,
    getAllProgress,
    bulkInsertProgress,
    getTotalReviewCount,
    getPacksOpened,
    incrementPacksOpened,
} from '../db/repo';
import { calculateAvailablePacks, openPack } from '../domain/pack';
import { getCategoryName } from '../data/categories';
import type { TermCard } from '../domain/models';
import { audioSynth } from '../utils/audio';

type Phase = 'ready' | 'opening' | 'reveal' | 'empty';

export function PackOpen() {
    const navigate = useNavigate();
    const [phase, setPhase] = useState<Phase>('ready');
    const [available, setAvailable] = useState(0);
    const [discoveredCards, setDiscoveredCards] = useState<TermCard[]>([]);
    const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function init() {
            const [total, opened] = await Promise.all([
                getTotalReviewCount(),
                getPacksOpened(),
            ]);
            const packs = calculateAvailablePacks(total, opened);
            setAvailable(packs);
            if (packs === 0) setPhase('empty');
            setLoading(false);
        }
        init();
    }, []);

    const handleOpen = useCallback(async () => {
        setPhase('opening');

        setDiscoveredCards([]);
        setFlippedCards({});

        // 演出のための遅延
        await new Promise(res => setTimeout(res, 1500));

        const [allCards, allProgress] = await Promise.all([
            getAllCards(),
            getAllProgress(),
        ]);

        const { discoveredIds, newProgresses } = openPack(allCards, allProgress);

        if (discoveredIds.length > 0) {
            await bulkInsertProgress(newProgresses);
            await incrementPacksOpened();
            const cards = allCards.filter(c => discoveredIds.includes(c.id));
            setDiscoveredCards(cards);

            // 全てのカードを最初は裏向きにする
            const initFlipped: Record<string, boolean> = {};
            cards.forEach(c => initFlipped[c.id] = false);
            setFlippedCards(initFlipped);

            // パック開封ファンファーレ
            audioSynth.playFanfare();
        }

        setAvailable(prev => Math.max(0, prev - 1));
        setPhase('reveal');
    }, []);

    const handleFlip = (id: string) => {
        if (!flippedCards[id]) {
            audioSynth.playPackFlip();
        }
        setFlippedCards(prev => ({ ...prev, [id]: true }));
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-pulse-soft text-[var(--color-accent)]">読み込み中...</div>
            </div>
        );
    }

    return (
        <div className="px-4 py-6 max-w-lg mx-auto text-center">
            {/* ヘッダー */}
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">
                🎁 パック開封
            </h1>

            {/* パックが無い場合 */}
            {phase === 'empty' && (
                <div className="py-12 animate-slide-up">
                    <div className="text-4xl mb-4">📦</div>
                    <p className="text-[var(--color-text-secondary)] mb-4">
                        開封できるパックがありません
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)] mb-6">
                        学習を続けてパックを獲得しましょう！
                    </p>
                    <button
                        onClick={() => navigate('/study')}
                        className="py-3 px-8 rounded-xl bg-[var(--color-accent)] text-white font-semibold cursor-pointer border-none"
                    >
                        学習する
                    </button>
                </div>
            )}

            {/* 開封準備 */}
            {phase === 'ready' && (
                <div className="py-8 animate-slide-up">
                    <div className="text-6xl mb-6 animate-float">🎁</div>
                    <p className="text-[var(--color-text-secondary)] mb-2">
                        パックが {available} 個あります
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)] mb-8">
                        タップして開封しよう
                    </p>
                    <button
                        onClick={handleOpen}
                        className="py-4 px-12 rounded-2xl bg-gradient-to-r from-[var(--color-accent)] to-[var(--rarity-e)] text-white font-bold text-lg cursor-pointer border-none animate-pack-glow hover:scale-105 transition-transform"
                    >
                        ✨ 開封する！
                    </button>
                </div>
            )}

            {/* 開封演出 */}
            {phase === 'opening' && (
                <div className="py-16">
                    <div className="relative inline-block">
                        <div className="text-7xl animate-pack-glow rounded-3xl p-8">
                            🎁
                        </div>
                        {/* キラキラ */}
                        {[...Array(6)].map((_, i) => (
                            <span
                                key={i}
                                className="absolute text-2xl animate-sparkle"
                                style={{
                                    top: `${20 + Math.sin(i * 60 * Math.PI / 180) * 50}%`,
                                    left: `${50 + Math.cos(i * 60 * Math.PI / 180) * 50}%`,
                                    animationDelay: `${i * 0.2}s`,
                                }}
                            >
                                ✦
                            </span>
                        ))}
                    </div>
                    <p className="mt-6 text-[var(--color-accent-light)] animate-pulse-soft font-semibold">
                        開封中...
                    </p>
                </div>
            )}

            {/* 結果表示 */}
            {phase === 'reveal' && (
                <div className="py-6">
                    {discoveredCards.length === 0 ? (
                        <div className="animate-slide-up">
                            <div className="text-4xl mb-4">🎊</div>
                            <p className="text-[var(--color-text-primary)] font-semibold mb-2">
                                すべての用語を発見済みです！
                            </p>
                            <p className="text-sm text-[var(--color-text-muted)]">
                                素晴らしい！全カード収集完了！
                            </p>
                        </div>
                    ) : (
                        <>
                            <p className="text-[var(--color-accent-light)] font-semibold mb-6 animate-slide-up">
                                ✨ 新しい用語を発見！
                            </p>
                            <div className="flex flex-col gap-5">
                                {discoveredCards.map((card, idx) => {
                                    const isFlipped = flippedCards[card.id];

                                    return (
                                        <div
                                            key={card.id}
                                            className="animate-card-reveal flashcard"
                                            style={{ animationDelay: `${idx * 0.2}s`, minHeight: '130px' }}
                                        >
                                            <div className={`flashcard-inner w-full h-full relative cursor-pointer ${isFlipped ? 'flipped' : ''}`}
                                                onClick={() => handleFlip(card.id)}
                                            >
                                                {/* カード裏面 (タップ前) */}
                                                <div className="flashcard-front absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-800 border-2 border-indigo-500/40 flex items-center justify-center flex-col shadow-lg hover:shadow-indigo-500/20 transition-shadow">
                                                    <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center mb-2 animate-pulse-soft">
                                                        <span className="text-2xl">✨</span>
                                                    </div>
                                                    <span className="text-indigo-300 font-bold tracking-widest text-sm">TAP TO REVEAL</span>
                                                </div>

                                                {/* カード表面 (タップ後/実際のカード内容) */}
                                                <div className={`flashcard-back w-full h-full p-5 rounded-2xl border-2 bg-[var(--color-bg-secondary)] text-left rarity-${card.rarity}`}>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${card.rarity === 'E' ? 'bg-purple-500/20 text-[var(--rarity-e)]' :
                                                            card.rarity === 'R' ? 'bg-blue-500/20 text-[var(--rarity-r)]' :
                                                                'bg-gray-500/20 text-[var(--rarity-c)]'
                                                            }`}>
                                                            {card.rarity === 'E' ? '✦ Epic' : card.rarity === 'R' ? '◆ Rare' : '● Common'}
                                                        </span>
                                                        <span className="text-xs text-[var(--color-text-muted)]">
                                                            {getCategoryName(card.category)}
                                                        </span>
                                                    </div>
                                                    <p className="text-xl font-bold text-[var(--color-text-primary)] mb-1">
                                                        {card.term}
                                                    </p>
                                                    <p className="text-sm text-[var(--color-text-secondary)]">
                                                        {card.short}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    <div className="flex gap-3 mt-8 animate-slide-up" style={{ animationDelay: `${discoveredCards.length * 0.3 + 0.3}s` }}>
                        {available > 0 && (
                            <button
                                onClick={() => { setPhase('ready'); setDiscoveredCards([]); }}
                                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[var(--color-accent)] to-[var(--rarity-e)] text-white font-semibold cursor-pointer border-none"
                            >
                                もう1パック（残{available}）
                            </button>
                        )}
                        <button
                            onClick={() => navigate('/')}
                            className="flex-1 py-3 rounded-xl bg-[var(--color-bg-card)] text-[var(--color-text-primary)] font-semibold cursor-pointer border-none"
                        >
                            図鑑に戻る
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
