/**
 * カテゴリ詳細ページ
 * カテゴリ内の用語カード一覧 + フィルタ
 */
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCardsByCategory, getAllProgress } from '../db/repo';
import { getCategoryById } from '../data/categories';
import { CardTile } from '../components/CardTile';
import type { TermCard, TermProgress, Stage } from '../domain/models';

type Filter = 'all' | 'undiscovered' | 'discovered';

export function CategoryPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [cards, setCards] = useState<TermCard[]>([]);
    const [progress, setProgress] = useState<TermProgress[]>([]);
    const [filter, setFilter] = useState<Filter>('all');
    const [loading, setLoading] = useState(true);

    const category = id ? getCategoryById(id) : undefined;

    useEffect(() => {
        if (!id) return;
        async function load() {
            const [c, p] = await Promise.all([
                getCardsByCategory(id!),
                getAllProgress(),
            ]);
            setCards(c);
            setProgress(p);
            setLoading(false);
        }
        load();
    }, [id]);

    if (!category) {
        return (
            <div className="px-4 py-6 text-center">
                <p className="text-[var(--color-text-muted)]">カテゴリが見つかりません</p>
            </div>
        );
    }

    const progressMap = new Map(progress.map(p => [p.termId, p]));

    const filteredCards = cards.filter(card => {
        const prog = progressMap.get(card.id);
        const stage: Stage = prog?.stage ?? 0;
        switch (filter) {
            case 'undiscovered': return stage === 0;
            case 'discovered': return stage >= 1;
            default: return true;
        }
    });

    const FILTERS: { key: Filter; label: string }[] = [
        { key: 'all', label: 'すべて' },
        { key: 'discovered', label: '発見済' },
        { key: 'undiscovered', label: '未確認' },
    ];

    return (
        <div className="px-4 py-6 max-w-lg mx-auto">
            {/* ヘッダー */}
            <div className="flex items-center gap-3 mb-5">
                <button
                    onClick={() => navigate('/')}
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] bg-transparent border-none cursor-pointer text-xl"
                >
                    ←
                </button>
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)]">
                        {category.icon} {category.name}
                    </h1>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                        {cards.length}語
                    </p>
                </div>
            </div>

            {/* フィルタ */}
            <div className="flex gap-2 mb-4">
                {FILTERS.map(f => (
                    <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border-none ${filter === f.key
                                ? 'bg-[var(--color-accent)] text-white'
                                : 'bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]'
                            }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* カード一覧 */}
            {loading ? (
                <div className="text-center py-8 animate-pulse-soft text-[var(--color-accent)]">読み込み中...</div>
            ) : filteredCards.length === 0 ? (
                <div className="text-center py-8 text-[var(--color-text-muted)]">
                    該当する用語がありません
                </div>
            ) : (
                <div className="flex flex-col gap-2">
                    {filteredCards.map((card, idx) => (
                        <div key={card.id} className="animate-slide-up" style={{ animationDelay: `${idx * 30}ms` }}>
                            <CardTile card={card} progress={progressMap.get(card.id)} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
