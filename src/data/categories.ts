/**
 * カテゴリ定義
 */

import type { Category } from '../domain/models';

export const CATEGORIES: Category[] = [
    { id: 'technology-basics', name: '基礎理論', icon: '🧮', order: 1 },
    { id: 'computer-system', name: 'コンピュータシステム', icon: '🖥️', order: 2 },
    { id: 'technology-elements', name: '技術要素', icon: '⚙️', order: 3 },
    { id: 'development', name: '開発技術', icon: '🛠️', order: 4 },
    { id: 'project-mgmt', name: 'プロジェクトマネジメント', icon: '📋', order: 5 },
    { id: 'service-mgmt', name: 'サービスマネジメント', icon: '🔧', order: 6 },
    { id: 'system-strategy', name: 'システム戦略', icon: '🎯', order: 7 },
    { id: 'management-strategy', name: '経営戦略', icon: '📊', order: 8 },
    { id: 'corporate-legal', name: '企業と法務', icon: '⚖️', order: 9 },
];

/** IDからカテゴリを取得 */
export function getCategoryById(id: string): Category | undefined {
    return CATEGORIES.find(c => c.id === id);
}

/** カテゴリ名を取得（見つからない場合はIDをそのまま返す） */
export function getCategoryName(id: string): string {
    return getCategoryById(id)?.name ?? id;
}
