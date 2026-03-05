/**
 * 検索画面
 * 部分一致検索（1〜2文字でも候補表示）
 */
import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllCards, getAllProgress } from '../db/repo';
import type { TermCard, Rarity } from '../domain/models';

type FilterRarity = Rarity | 'ALL';

export function Search() {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [selectedRarity, setSelectedRarity] = useState<FilterRarity>('ALL');
    const [discoveredCards, setDiscoveredCards] = useState<TermCard[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const [cards, progs] = await Promise.all([
                getAllCards(),
                getAllProgress()
            ]);
            const progMap = new Map(progs.map(p => [p.termId, p]));
            const discovered = cards.filter(c => {
                const p = progMap.get(c.id);
                return p && p.stage >= 1;
            });
            setDiscoveredCards(discovered);
            setLoading(false);
        }
        load();
    }, []);

    const results = useMemo(() => {
        let filtered = discoveredCards;

        // レアリティ絞り込み
        if (selectedRarity !== 'ALL') {
            filtered = filtered.filter(c => c.rarity === selectedRarity);
        }

        // テキスト絞り込み（term, short, tags）
        const q = query.trim().toLowerCase();
        if (q) {
            filtered = filtered.filter(c =>
                c.term.toLowerCase().includes(q) ||
                c.short.toLowerCase().includes(q) ||
                c.tags.some(tag => tag.toLowerCase().includes(q))
            );
        }

        return filtered;
    }, [discoveredCards, query, selectedRarity]);

    if (loading) {
        return (
            <div className="flex items-center justify-center p-8">
                <span className="animate-pulse-soft text-[var(--color-text-muted)]">読み込み中...</span>
            </div>
        );
    }

    return (
        <div className="px-4 py-6 max-w-lg mx-auto pb-24">
            {/* ヘッダー */}
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                🔍 検索
            </h1>

            {/* 検索入力 */}
            <div className="relative mb-4">
                <input
                    type="text"
                    className="search-input w-full pl-3 pr-10"
                    placeholder="用語やタグ（例: #DB）で検索..."
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                />
                {query && (
                    <button
                        onClick={() => setQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white bg-transparent border-none cursor-pointer p-1"
                    >
                        ✕
                    </button>
                )}
            </div>

            {/* フィルター */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                <button
                    onClick={() => setSelectedRarity('ALL')}
                    className={`filter-chip ${selectedRarity === 'ALL' ? 'active bg-[var(--color-accent)] text-white' : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]'} px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border border-[var(--color-border)] cursor-pointer transition-colors`}
                >
                    すべて
                </button>
                <button
                    onClick={() => setSelectedRarity('C')}
                    className={`filter-chip ${selectedRarity === 'C' ? 'active bg-gray-600 text-[var(--rarity-c)]' : 'bg-[var(--color-bg-secondary)] text-gray-400'} px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border border-gray-600 cursor-pointer transition-colors`}
                >
                    ● Common
                </button>
                <button
                    onClick={() => setSelectedRarity('R')}
                    className={`filter-chip ${selectedRarity === 'R' ? 'active bg-blue-900 text-[var(--rarity-r)]' : 'bg-[var(--color-bg-secondary)] text-blue-400'} px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border border-blue-900 cursor-pointer transition-colors`}
                >
                    ◆ Rare
                </button>
                <button
                    onClick={() => setSelectedRarity('E')}
                    className={`filter-chip ${selectedRarity === 'E' ? 'active bg-purple-900 text-[var(--rarity-e)]' : 'bg-[var(--color-bg-secondary)] text-purple-400'} px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border border-purple-900 cursor-pointer transition-colors`}
                >
                    ✦ Epic
                </button>
            </div>

            {/* 結果一覧 */}
            <div className="text-sm text-[var(--color-text-muted)] mb-3">
                {results.length} 件見つかりました
            </div>

            {results.length === 0 ? (
                <div className="text-center py-8 text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)] rounded-2xl border border-[var(--color-border)]">
                    該当する用語がありません
                </div>
            ) : (
                <div className="flex flex-col gap-2">
                    {results.map((card, idx) => (
                        <button
                            key={card.id}
                            onClick={() => navigate(`/term/${card.id}`)}
                            className={`animate-slide-up w-full text-left p-3 rounded-xl bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-card)] transition-all cursor-pointer border-2 border-transparent rarity-${card.rarity} hover:scale-[1.01]`}
                            style={{ animationDelay: `${idx * 20}ms` }}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <p className="font-bold text-sm text-[var(--color-text-primary)]">
                                    {card.term}
                                </p>
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${card.rarity === 'E' ? 'bg-purple-500/20 text-[var(--rarity-e)]' :
                                    card.rarity === 'R' ? 'bg-blue-500/20 text-[var(--rarity-r)]' :
                                        'bg-gray-500/20 text-[var(--rarity-c)]'
                                    }`}>
                                    {card.rarity}
                                </span>
                            </div>
                            <p className="text-xs text-[var(--color-text-secondary)] truncate mb-1.5">
                                {card.short}
                            </p>
                            {card.tags && card.tags.length > 0 && (
                                <div className="flex gap-1 flex-wrap">
                                    {card.tags.slice(0, 3).map(t => (
                                        <span key={t} className="text-[10px] text-[var(--color-text-muted)] bg-[var(--color-bg-primary)] px-1.5 py-0.5 rounded-md">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
