/**
 * 進捗チップコンポーネント
 * カテゴリの収集率を表示するプログレスバー
 */

interface ProgressChipProps {
    /** 発見済みカード数 */
    discovered: number;
    /** 合計カード数 */
    total: number;
}

export function ProgressChip({ discovered, total }: ProgressChipProps) {
    const percentage = total === 0 ? 0 : Math.round((discovered / total) * 100);

    return (
        <div className="flex items-center gap-2">
            <div className="progress-bar-track flex-1 min-w-[60px]">
                <div
                    className="progress-bar-fill"
                    style={{ width: `${percentage}%` }}
                />
            </div>
            <span className="text-xs text-[var(--color-text-secondary)] whitespace-nowrap">
                {discovered}/{total}
            </span>
        </div>
    );
}
