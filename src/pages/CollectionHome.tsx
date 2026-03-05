/**
 * 図鑑ホーム
 * カテゴリ一覧 + 収集率 + ほんのり達成感表示
 */
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { getAllCards, getAllProgress, getTodayReviewCount, getTotalReviewCount, getPacksOpened, getStreak } from '../db/repo';
import { calculateAvailablePacks } from '../domain/pack';
import { ProgressChip } from '../components/ProgressChip';
import { seedIfNeeded } from '../data/seed';
import type { TermCard, TermProgress } from '../domain/models';
import { useInstallPrompt } from '../components/useInstallPrompt';

export function CollectionHome() {
    const navigate = useNavigate();
    const [cards, setCards] = useState<TermCard[]>([]);
    const [progress, setProgress] = useState<TermProgress[]>([]);
    const [todayCount, setTodayCount] = useState(0);
    const [streak, setStreak] = useState(0);
    const [availablePacks, setAvailablePacks] = useState(0);
    const [loading, setLoading] = useState(true);
    const { isInstallable, promptInstall } = useInstallPrompt();

    useEffect(() => {
        async function init() {
            // 初回シード投入
            await seedIfNeeded();
            // データ読み込み
            const [c, p, today, total, opened, strk] = await Promise.all([
                getAllCards(),
                getAllProgress(),
                getTodayReviewCount(),
                getTotalReviewCount(),
                getPacksOpened(),
                getStreak(),
            ]);
            setCards(c);
            setProgress(p);
            setTodayCount(today);
            setStreak(strk);
            setAvailablePacks(calculateAvailablePacks(total, opened));
            setLoading(false);
        }
        init();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-pulse-soft text-[var(--color-accent)]">読み込み中...</div>
            </div>
        );
    }

    const progressMap = new Map(progress.map(p => [p.termId, p]));
    const totalCards = cards.length;
    const discoveredTotal = progress.filter(p => p.stage >= 1).length;

    return (
        <div className="px-4 py-6 max-w-lg mx-auto">
            {/* ヘッダー */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
                    📖 FE用語図鑑
                </h1>
                <p className="text-sm text-[var(--color-text-secondary)]">
                    用語を集めて、いつのまにか合格へ
                </p>
            </div>

            {/* ほんのり達成感 & ストリーク & デイリー目標 */}
            <div className="animate-slide-up mb-5 flex flex-col gap-3">
                {/* 達成バッジ */}
                <div className="achievement-badge flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {streak > 0 ? (
                            <span className="font-bold text-[var(--color-warning)]">{streak}日連続🔥</span>
                        ) : (
                            <span>✨</span>
                        )}
                        <span className="text-sm">今日 {todayCount} 回学習</span>
                    </div>
                    <div className="text-xs text-[var(--color-text-muted)]">
                        収集 {discoveredTotal}/{totalCards}
                    </div>
                </div>

                {/* デイリー目標プログレスバー (目標10回) */}
                <div className="hero-stats">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-xs font-bold text-[var(--color-text-secondary)]">デイリー目標</span>
                        <span className="text-xs font-bold text-[var(--color-accent-light)]">{Math.min(todayCount, 10)} / 10</span>
                    </div>
                    <ProgressChip discovered={Math.min(todayCount, 10)} total={10} />
                    {todayCount >= 10 && (
                        <p className="mt-2 text-xs text-[var(--color-success)] font-semibold text-right">
                            🎊 今日の目標達成！素晴らしい！
                        </p>
                    )}
                </div>
            </div>

            {/* インストールバナー (PWA未インストール時のみ表示) */}
            {isInstallable && (
                <button
                    onClick={promptInstall}
                    className="w-full mb-5 p-3 rounded-xl bg-slate-800 border border-indigo-500/50 flex items-center justify-between text-left cursor-pointer transition-colors hover:bg-slate-700 animate-slide-up"
                >
                    <div>
                        <div className="text-sm font-bold text-slate-200">📱 アプリをインストール</div>
                        <div className="text-xs text-slate-400 mt-1">ホーム画面に追加して快適に学習しましょう</div>
                    </div>
                    <span className="text-indigo-400 font-bold text-xl px-2">+</span>
                </button>
            )}

            {/* パック通知 */}
            {availablePacks > 0 && (
                <button
                    onClick={() => navigate('/pack')}
                    className="w-full mb-5 p-3 rounded-xl bg-gradient-to-r from-[var(--color-accent)] to-[var(--rarity-e)] text-white font-semibold text-center cursor-pointer border-none animate-pack-glow"
                >
                    🎁 パック開封可能！（{availablePacks}個）
                </button>
            )}

            {/* 全体収集率 */}
            <div className="mb-5">
                <ProgressChip discovered={discoveredTotal} total={totalCards} />
            </div>

            {/* カテゴリ一覧 */}
            <div className="flex flex-col gap-3">
                {CATEGORIES.map((cat, idx) => {
                    const catCards = cards.filter(c => c.category === cat.id);
                    const catDiscovered = catCards.filter(c => progressMap.has(c.id) && (progressMap.get(c.id)!.stage >= 1)).length;
                    return (
                        <button
                            key={cat.id}
                            onClick={() => navigate(`/category/${cat.id}`)}
                            className="animate-slide-up flex items-center gap-3 p-4 rounded-xl bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-card)] transition-all duration-200 cursor-pointer border border-[var(--color-border)] border-opacity-50 text-left"
                            style={{ animationDelay: `${idx * 60}ms` }}
                        >
                            <span className="text-2xl">{cat.icon}</span>
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm text-[var(--color-text-primary)]">
                                    {cat.name}
                                </p>
                                <div className="mt-1">
                                    <ProgressChip discovered={catDiscovered} total={catCards.length} />
                                </div>
                            </div>
                            <span className="text-[var(--color-text-muted)]">›</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
