/**
 * 用語詳細（辞書ビュー）
 */
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCardById, getProgress } from '../db/repo';
import { getCategoryName } from '../data/categories';
import type { TermCard, TermProgress, Stage } from '../domain/models';

const STAGE_LABELS: Record<Stage, string> = {
    0: '未確認',
    1: '発見',
    2: '学習中',
    3: '習得中',
    4: 'マスター',
};

const STAGE_COLORS: Record<Stage, string> = {
    0: 'var(--color-text-muted)',
    1: 'var(--color-accent-light)',
    2: 'var(--color-warning)',
    3: 'var(--color-success)',
    4: 'var(--rarity-e)',
};

export function TermDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [card, setCard] = useState<TermCard | null>(null);
    const [prog, setProg] = useState<TermProgress | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        async function load() {
            const [c, p] = await Promise.all([
                getCardById(id!),
                getProgress(id!),
            ]);
            setCard(c ?? null);
            setProg(p ?? null);
            setLoading(false);
        }
        load();
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-pulse-soft text-[var(--color-accent)]">読み込み中...</div>
            </div>
        );
    }

    if (!card) {
        return (
            <div className="px-4 py-6 text-center">
                <p className="text-[var(--color-text-muted)]">用語が見つかりません</p>
            </div>
        );
    }

    const stage: Stage = prog?.stage ?? 0;
    const isDiscovered = stage >= 1;

    return (
        <div className="px-4 py-6 max-w-lg mx-auto">
            {/* 戻るボタン */}
            <button
                onClick={() => navigate(-1)}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] bg-transparent border-none cursor-pointer text-xl mb-4"
            >
                ←
            </button>

            {/* カード */}
            <div className={`rounded-2xl border-2 p-6 bg-[var(--color-bg-secondary)] rarity-${card.rarity} animate-slide-up`}>
                {/* レアリティバッジ */}
                <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${card.rarity === 'E' ? 'bg-[var(--rarity-e)] bg-opacity-20 text-[var(--rarity-e)]' :
                            card.rarity === 'R' ? 'bg-[var(--rarity-r)] bg-opacity-20 text-[var(--rarity-r)]' :
                                'bg-[var(--rarity-c)] bg-opacity-20 text-[var(--rarity-c)]'
                        }`}>
                        {card.rarity === 'E' ? 'Epic' : card.rarity === 'R' ? 'Rare' : 'Common'}
                    </span>
                    <span className="text-sm" style={{ color: STAGE_COLORS[stage] }}>
                        {STAGE_LABELS[stage]}
                    </span>
                </div>

                {/* 用語名 */}
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
                    {isDiscovered ? card.term : '???'}
                </h1>

                {/* 短い説明 */}
                {isDiscovered && (
                    <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
                        {card.short}
                    </p>
                )}

                {/* カテゴリ・タグ */}
                {isDiscovered && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs px-2 py-1 rounded-lg bg-[var(--color-bg-card)] text-[var(--color-text-secondary)]">
                            📁 {getCategoryName(card.category)}
                        </span>
                        {card.tags.map(tag => (
                            <span
                                key={tag}
                                className="text-xs px-2 py-1 rounded-lg bg-[var(--color-bg-card)] text-[var(--color-text-muted)]"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* 進化段階 */}
                <div className="flex items-center gap-1.5 mb-4">
                    {([0, 1, 2, 3, 4] as Stage[]).map(s => (
                        <div
                            key={s}
                            className={`stage-dot ${s <= stage ? 'active' : 'inactive'}`}
                            style={{ width: 10, height: 10 }}
                        />
                    ))}
                </div>

                {/* 学習統計 */}
                {prog && isDiscovered && (
                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[var(--color-border)]">
                        <div className="text-center">
                            <p className="text-lg font-bold text-[var(--color-accent)]">{prog.seen}</p>
                            <p className="text-xs text-[var(--color-text-muted)]">閲覧回数</p>
                        </div>
                        <div className="text-center">
                            <p className="text-lg font-bold text-[var(--color-success)]">{prog.recallOk}</p>
                            <p className="text-xs text-[var(--color-text-muted)]">正解</p>
                        </div>
                        <div className="text-center">
                            <p className="text-lg font-bold text-[var(--color-danger)]">{prog.recallNg}</p>
                            <p className="text-xs text-[var(--color-text-muted)]">苦手</p>
                        </div>
                    </div>
                )}

                {/* 次回復習日 */}
                {prog && prog.dueAt > 0 && (
                    <div className="mt-3 text-xs text-[var(--color-text-muted)] text-center">
                        次回復習: {new Date(prog.dueAt).toLocaleDateString('ja-JP')}
                    </div>
                )}
            </div>

            {/* 学習ボタン */}
            {isDiscovered && (
                <button
                    onClick={() => navigate('/study')}
                    className="w-full mt-4 py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold cursor-pointer border-none hover:opacity-90 transition-opacity"
                >
                    📝 学習する
                </button>
            )}
        </div>
    );
}
