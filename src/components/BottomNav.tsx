/**
 * ボトムナビゲーション
 * 図鑑・検索・学習の3タブ
 */
import { useNavigate, useLocation } from 'react-router-dom';

interface NavItem {
    path: string;
    label: string;
    icon: string;
}

const NAV_ITEMS: NavItem[] = [
    { path: '/', label: '図鑑', icon: '📖' },
    { path: '/search', label: '検索', icon: '🔍' },
    { path: '/study', label: '学習', icon: '📝' },
];

export function BottomNav() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <nav className="bottom-nav fixed bottom-0 left-0 right-0 flex items-center justify-around py-2 px-4 z-50">
            {NAV_ITEMS.map(item => {
                const isActive =
                    item.path === '/'
                        ? location.pathname === '/' || location.pathname.startsWith('/category') || location.pathname.startsWith('/term')
                        : location.pathname.startsWith(item.path);

                return (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-all duration-200 border-none bg-transparent cursor-pointer ${isActive
                                ? 'text-[var(--color-accent-light)] scale-105'
                                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
                            }`}
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span className="text-xs font-medium">{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}
