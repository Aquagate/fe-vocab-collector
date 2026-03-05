/**
 * カードタイルコンポーネント
 * カード一覧での用語表示用
 */
import { useNavigate } from 'react-router-dom';
import type { TermCard, TermProgress, Stage } from '../domain/models';

interface CardTileProps {
    card: TermCard;
    progress?: TermProgress;
}

/** ステージのラベル */
const STAGE_LABELS: Record<Stage, string> = {
    0: '未確認',
    1: '発見',
    2: '学習中',
    3: '習得中',
    4: 'マスター',
};

/** ステージの色 */
const STAGE_COLORS: Record<Stage, string> = {
    0: 'text-[var(--color-text-muted)]',
    1: 'text-[var(--color-accent-light)]',
    2: 'text-[var(--color-warning)]',
    3: 'text-[var(--color-success)]',
    4: 'text-[var(--rarity-e)]',
};

export function CardTile({ card, progress }: CardTileProps) {
    const navigate = useNavigate();
    const stage: Stage = progress?.stage ?? 0;
    const isDiscovered = stage >= 1;

    return (
        <button
            onClick={() => navigate(`/term/${card.id}`)}
            className={`w-full text-left p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-card)] active:scale-[0.98] rarity-${card.rarity} ${!isDiscovered ? 'opacity-40' : ''
                }`}
        >
            <div className="flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm truncate ${isDiscovered ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'
                        }`}>
                        {isDiscovered ? card.term : '???'}
                    </p>
                    {isDiscovered && (
                        <p className="text-xs text-[var(--color-text-secondary)] truncate mt-0.5">
                            {card.short}
                        </p>
                    )}
                </div>
                <div className="flex flex-col items-end gap-1">
                    <span className={`text-xs font-medium ${STAGE_COLORS[stage]}`}>
                        {STAGE_LABELS[stage]}
                    </span>
                    <div className="flex gap-0.5">
                        {([0, 1, 2, 3, 4] as Stage[]).map(s => (
                            <div
                                key={s}
                                className={`stage-dot ${s <= stage ? 'active' : 'inactive'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </button>
    );
}
