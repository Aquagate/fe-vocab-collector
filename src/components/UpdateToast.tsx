import { useRegisterSW } from 'virtual:pwa-register/react';

export function UpdateToast() {
    const {
        offlineReady: [offlineReady, setOfflineReady],
        needRefresh: [needRefresh, setNeedRefresh],
        updateServiceWorker,
    } = useRegisterSW({
        onRegistered(r) {
            // SWが登録されたときの処理（必要に応じて）
            console.log('SW Registered:', r);
        },
        onRegisterError(error) {
            console.error('SW registration error', error);
        },
    });

    const close = () => {
        setOfflineReady(false);
        setNeedRefresh(false);
    };

    if (!offlineReady && !needRefresh) {
        return null;
    }

    return (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 animate-fade-in w-11/12 max-w-sm">
            <div className="glass-card bg-slate-800/95 border border-slate-700/50 p-4 rounded-xl shadow-lg flex flex-col gap-3">
                <div className="text-sm font-medium text-slate-200 text-center">
                    {offlineReady ? (
                        <span>オフラインでもアプリが利用可能になりました</span>
                    ) : (
                        <span>新しいコンテンツが利用可能です。更新しますか？</span>
                    )}
                </div>

                <div className="flex justify-center gap-3">
                    {needRefresh && (
                        <button
                            className="bg-accent hover:bg-accent-hover text-white text-sm font-bold py-2 px-4 rounded-lg transition-colors"
                            onClick={() => updateServiceWorker(true)}
                        >
                            更新する
                        </button>
                    )}
                    <button
                        className="bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-bold py-2 px-4 rounded-lg transition-colors"
                        onClick={close}
                    >
                        閉じる
                    </button>
                </div>
            </div>
        </div>
    );
}
