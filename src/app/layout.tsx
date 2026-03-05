/**
 * 共通レイアウト（ヘッダー + メインコンテンツ + ボトムナビ）
 */
import { Outlet } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { UpdateToast } from '../components/UpdateToast';
import { AudioToggle } from '../components/AudioToggle';

export function Layout() {
    return (
        <div className="flex flex-col h-full">
            <AudioToggle />
            {/* メインコンテンツ */}
            <main className="flex-1 overflow-y-auto pb-20">
                <Outlet />
            </main>

            {/* ボトムナビゲーション */}
            <BottomNav />

            {/* PWA更新/オフライン通知トースト */}
            <UpdateToast />
        </div>
    );
}
